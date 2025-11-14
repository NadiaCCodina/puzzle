export default class NivelBase extends Phaser.Scene {
  constructor(key, fondo, sprites, scale = 0.4, tiempo, espacio, mundo) {
    super({ key });
    this.fondoKey = fondo;
    this.spritesKeys = sprites;
    this.scaleNivel = scale;
    this.tiempo = tiempo;
    this.espacio = espacio;
    this.spriting = false;
    this.mundo = mundo;
  }

  preload() {
    // CARGA DE IMÁGENES Y AUDIO
    this.load.image("marco", "../img/marco4.png");
    this.load.image("pausa", "../img/pausa1.png");
    this.load.image("fondoNube", "../img/fondoNubes.png");
    this.load.image(this.fondoKey, `../img/${this.fondoKey}.png`);
    this.load.audio('musicaFondo', '../audio/totoro.mp3');

    this.spritesKeys.forEach(s => {
      this.load.spritesheet(s.key, `../img/${s.key}.png`, {
        frameWidth: s.width,
        frameHeight: s.height
      });
      this.load.image("pasto", "../img/fondoPasto.png");
      this.load.image("logrosFondo", "../img/logrosPuzzle.png");
    });

    this.load.image('ok', './img/ok.png');
    this.load.audio('magia', './audio/Accept.mp3');
  }

  create() {
    // DIMENSIONES DEL CANVAS
    const canvaWidth = this.sys.game.config.width;
    const canvaHeight = this.sys.game.config.height;

    // MUNDO ACTUAL
    const mundo = this.registry.get("mundo");
    console.log("Mundo en nivel " + mundo);

    // DATOS DE USUARIO
    const usuario = this.registry.get("usuario");

    // MÚSICA DE FONDO (SOLO UNA VEZ)
    if (!this.game.musica) {
      this.game.musica = this.sound.add('musicaFondo', { loop: true, volume: 0.5 });
      this.game.musica.play();
    }
    if (!this.game.musica.isPlaying) {
     
      this.game.musica.play();
    }
    // TEXTO NIVEL
    this.nivelText = this.add.text(290, 60, "Nivel: " + `${this.nivelActual}`, {
      fontSize: "35px",
      color: "#252d29ff",
      fontFamily: '"Courier Prime", monospace',
      fontStyle: "bold"
    }).setOrigin(1, 0).setDepth(1);

    // TEXTO TIEMPO
    this.timeText = this.add.text(canvaWidth / 2+35, 20, "Tiempo: 10", {
      fontSize: "75px",
      color: "#252d29ff",
      fontFamily: '"Courier Prime", monospace',
      fontStyle: "bold"
    }).setOrigin(1, 0).setDepth(1);

    // IMÁGENES DE FONDO
    const pasto = this.add.image(canvaWidth / 2, canvaHeight / 2, "pasto").setOrigin(0.5).setScale(1);
    const fondo = this.add.image(canvaWidth / 2, canvaHeight / 2 - 20, this.fondoKey).setOrigin(0.5);
    this.add.image(canvaWidth / 2 - 30, canvaHeight / 2 - 5, "marco").setOrigin(0.5).setScale(1.135);

    // TIMER DE NIVEL
    this.timer = this.time.addEvent({
      delay: this.tiempo + 2,
      callback: () => this.gameOver(),
      callbackScope: this
    });

    // BOTÓN DE PAUSA
    let button = this.add.image(this.sys.game.config.width - 165, 70, "pausa")
      .setOrigin(0.5)
      .setScale(0.08)
      .setAlpha(0.5);

    button.setInteractive({ useHandCursor: true });

    button.on('pointerdown', () => {
      this.scene.launch('menu', { nivelKey: this.scene.key, mundo: this.registry.get("mundo") });
      this.scene.bringToTop('menu');
      this.scene.pause();
    });

    // CREAR ANIMACIONES Y SPRITES
    this.crearAnimaciones();
    this.mostrarSprites(this.spritesKeys, fondo);
  }

  update() {
    // ACTUALIZA EL TIEMPO RESTANTE
    let remaining = Math.ceil((this.timer.delay - this.timer.getElapsed()) / 1000);
    this.timeText.setText( remaining);
  }

  crearAnimaciones() {
    // CREA ANIMACIONES PARA LOS SPRITES
    this.spritesKeys.forEach(nombre => {
      this.anims.create({
        key: `${nombre.key}_click`,
        frames: this.anims.generateFrameNumbers(nombre.key, { start: 0, end: 2 }),
        frameRate: 7,
        repeat: 1,
      });
    });
  }

  mostrarSprites(sprites, fondo) {
    // UBICACIÓN BASE DE IMÁGENES
    let ubicaciony = 150;
    let ubicacionx = 770;

    // LÍMITES DEL ÁREA DE FONDO
    const left = fondo.x - fondo.displayWidth * fondo.originX;
    const right = fondo.x + fondo.displayWidth * (1 - fondo.originX);
    const top = fondo.y - fondo.displayHeight * fondo.originY;
    const bottom = fondo.y + fondo.displayHeight * (1 - fondo.originY);

    const usedPositions = [];

    // COLOCAR SPRITES ALEATORIAMENTE
    sprites.forEach(sprite => {
      let x, y, tries = 0;
      do {
        x = Phaser.Math.Between(left + 60, right - 60);
        y = Phaser.Math.Between(top + 60, bottom - 60);
        tries++;
      } while (isTooClose(x, y, usedPositions) && tries < 100);

      usedPositions.push({ x, y });

      // SPRITE INTERACTIVO
      const spriteok = this.physics.add.sprite(x, y, sprite.key).setInteractive().setScale(sprite.scale);
      const imagenes = this.add.sprite(ubicaciony, ubicacionx, sprite.key).setOrigin(0).setScale(sprite.scaleImagen);

      ubicaciony += this.espacio;

      // CLICK EN SPRITE
      spriteok.on('pointerdown', () => {
        this.spriting = true;
        spriteok.play(`${sprite.key}_click`);
        this.sound.play('magia', { volume: 0.2 });

        spriteok.once('animationcomplete', () => {
          spriteok.destroy();
          this.add.sprite(imagenes.x + imagenes.displayWidth / 2, imagenes.y + imagenes.displayHeight / 2, 'ok')
            .setScale(0.1)
            .setOrigin(-0.1);
          this.checkNivelCompletado();
          this.spriting = false;
        });
      });
    });
  }

  gameOver() {
    // GAME OVER SI EL TIEMPO TERMINA
    if (this.spriting) return;
    alert("Game Over");
    this.scene.restart();
  }

  checkNivelCompletado() {
    // VERIFICA SI QUEDAN SPRITES ACTIVOS
    const activos = this.children.list.filter(obj => obj.input);
    if (activos.length === 1) this.tiempoFinNivel();
  }

  tiempoFinNivel() {
    // PASA A LA ESCENA DE TRANSICIÓN
    this.scene.start('transicion', {
      actual: this.nivelActual,
      siguiente: this.nextSceneKey,
      mundo: this.mundo
    });
  }

  guardarProgreso() {
    // GUARDA EL PROGRESO EN EL SERVIDOR
    fetch("/progreso/guardar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nivel: this.nivelActual })
    })
      .then(res => res.json())
      .then(data => console.log("Progreso actualizado:", data))
      .catch(err => console.error("Error al guardar progreso:", err));
  }
}

// FUNCIÓN AUXILIAR PARA EVITAR SOLAPAMIENTO DE SPRITES
function isTooClose(x, y, positions) {
  const minDistance = 150;
  return positions.some(pos => Phaser.Math.Distance.Between(x, y, pos.x, pos.y) < minDistance);
}
