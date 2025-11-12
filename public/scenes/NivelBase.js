export default class NivelBase extends Phaser.Scene {
  constructor(key, fondo, sprites, scale = 0.4, tiempo, espacio) {
    super({ key });
    this.fondoKey = fondo;
    this.spritesKeys = sprites;
    this.scaleNivel = scale;
    this.tiempo = tiempo;
    this.espacio = espacio;
    this.spriting = false;
  }


  preload() {
    this.load.image("marco", "../img/marcoPuzzle.png")
    this.load.image("pausa", "../img/pausa1.png")
    this.load.image("fondoNube", "../img/fondoNubes.png")
    this.load.image(this.fondoKey, `../img/${this.fondoKey}.png`);
    this.load.audio('musicaFondo', '../audio/totoro.mp3');
    this.spritesKeys.forEach(s => {
      this.load.spritesheet(s.key, `../img/${s.key}.png`, { frameWidth: s.width, frameHeight: s.height });

      this.load.image("pasto", "../img/pasto2.png")
      this.load.image("logrosFondo", "../img/logrosPuzzle.png")
    });

    this.load.image('ok', './img/ok.png');
    this.load.audio('magia', './audio/Accept.mp3');
  }


  create() {
    const canvaWidth = this.sys.game.config.width;
    const canvaHeight = this.sys.game.config.height;
    //var spriting = false;

    //TEXTOS
    const usuario = this.registry.get("usuario");
    if (!this.game.musica) {
      this.game.musica = this.sound.add('musicaFondo', { loop: true, volume: 0.5 });
      this.game.musica.play();
    }

    this.nivelText = this.add.text(250,
      35, "Nivel: " + `${this.nivelActual}`, {
      fontSize: "30px",
      color: "#252d29ff",
      fontFamily: "'MuseoModerno', sans-serif",
      fontStyle: "bold"
    }).setOrigin(1, 0).setDepth(1);

    // this.usuarioText = this.add.text(600,
    //   35, `${usuario.nombre}`, {
    //   fontSize: "25px",
    //   color: "#252d29ff",
    //    fontFamily: "'MuseoModerno', sans-serif",
    //   fontStyle: "bold"
    // }).setOrigin(1, 0).setDepth(1);


    this.timeText = this.add.text(1050, 35,
      "Tiempo: 10",
      {
        fontSize: "30px",
        color: "#252d29ff",
        fontFamily: "'MuseoModerno', sans-serif",
        fontStyle: "bold"
      }).setOrigin(1, 0).setDepth(1);


    //IMAGENES TIEMPO 

    const pasto = this.add.image(canvaWidth / 2, (canvaHeight / 2) + 250, "pasto").setOrigin(0.5, 0.5).setScale(1.2);
    //const logrosFondo = this.add.image(canvaWidth / 2 , (canvaHeight / 2), "logrosFondo").setOrigin(0.5, 0.5).setScale(1.8)
    this.timer = this.time.addEvent({ delay: this.tiempo + 2, callback: () => this.gameOver(), callbackScope: this });
  
    const fondo = this.add.image(canvaWidth / 2, (canvaHeight / 2) - 30, this.fondoKey).setOrigin(0.5, 0.5);
    this.add.image(canvaWidth / 2, (canvaHeight / 2) + 5, "marco").setOrigin(0.5, 0.5).setScale(1.07)
    
    
    var button = null;
    button = this.add.image(this.sys.game.config.width - 165,
      50, "pausa").setOrigin(0.5).setScale(0.08).setAlpha(0.5);;;

    button.setInteractive({ useHandCursor: true });


    button.on('pointerdown', () => {
      // const nube = this.add.image(canvaWidth / 2, (canvaHeight / 2), "fondoNube").setOrigin(0.5, 0.5).setScale(1.3);
      //   var text= this.add.text(500,200, `${this.timer.data}`)
      this.scene.launch('menu', { nivelKey: this.scene.key });
      this.scene.pause();

    })
    this.crearAnimaciones();
    this.mostrarSprites(this.spritesKeys, fondo);

  }

  update() {
    //TIEMPO RESTANTE
    let remaining = Math.ceil((this.timer.delay - this.timer.getElapsed()) / 1000);
    this.timeText.setText("Tiempo: " + remaining);
  }

  crearAnimaciones() {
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
    let ubicaciony = 150;
    let ubicacionx = 750;

    const maxWidthS = 100;
    const maxHeightS = 100;

    const maxWidth = 90;
    const maxHeight = 90;

    const left = fondo.x - fondo.displayWidth * fondo.originX;
    const right = fondo.x + fondo.displayWidth * (1 - fondo.originX);
    const top = fondo.y - fondo.displayHeight * fondo.originY;
    const bottom = fondo.y + fondo.displayHeight * (1 - fondo.originY);


    const usedPositions = [];

    sprites.forEach(sprite => {

      let x, y, tries = 0;
      do {
        x = Phaser.Math.Between(left + 50, right - 50);
        y = Phaser.Math.Between(top + 50, bottom - 50);
        tries++;
      } while (isTooClose(x, y, usedPositions) && tries < 100);

      usedPositions.push({ x, y });
      const spriteok = this.physics.add.sprite(x, y, sprite.key).setInteractive().setScale(sprite.scale);
      const imagenes = this.add.sprite(ubicaciony, ubicacionx, sprite.key).setOrigin(0).setScale(sprite.scaleImagen);

      ubicaciony += this.espacio;

      spriteok.on('pointerdown', () => {
        this.spriting = true;
        spriteok.play(`${sprite.key}_click`);
        this.sound.play('magia', { volume: 0.2 });
        spriteok.once('animationcomplete', () => {
          spriteok.destroy();
          this.add.sprite(imagenes.x + imagenes.displayWidth / 2, imagenes.y + imagenes.displayHeight / 2, 'ok').setScale(0.1).setOrigin(-0.1);
          this.checkNivelCompletado();
          this.spriting = false;
        });
      });
    });
  }


  gameOver() {
    if(this.spriting){return}
    alert("Game Over");

    this.scene.restart();
  }
  checkNivelCompletado() {
    const activos = this.children.list.filter(obj => obj.input); 
    if (activos.length === 1) this.tiempoFinNivel();
  }

  tiempoFinNivel() {
    

      this.scene.start('transicion', { actual: this.nivelActual, siguiente: this.nextSceneKey });
   
  }
  guardarProgreso() {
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

function isTooClose(x, y, positions) {
  const minDistance = 150;
  return positions.some(pos => Phaser.Math.Distance.Between(x, y, pos.x, pos.y) < minDistance);
}

