class Escena extends Phaser.Scene {

  preload() {
    resize();
    //window.addEventListener('resize', resize);
    this.load.image('fondo', '../img/fondoGhibli5.JPG');
    this.load.image('fondo2', '../img/fondo2.png');
    this.load.image('fondo3', '../img/fondo3.png');
    this.load.spritesheet('img1', '../img/img1.png', { frameWidth: 141, frameHeight: 241 });
    this.load.spritesheet('img2', '../img/img2.png', { frameWidth: 100, frameHeight: 100 });
    this.load.spritesheet('img3', '../img/img3.png', { frameWidth: 430, frameHeight: 426 });
    this.load.spritesheet('img4', '../img/img41.png', { frameWidth: 300, frameHeight: 300 });
    this.load.spritesheet('img5', '../img/img54.png', { frameWidth: 240, frameHeight: 210 });
    this.load.spritesheet('img6', '../img/img6.png', { frameWidth: 666, frameHeight: 600 });
    this.load.spritesheet('img7', '../img/img7.png', { frameWidth: 170, frameHeight: 140 });
    this.load.spritesheet('img8', '../img/img8.png', { frameWidth: 400, frameHeight: 300 });
    this.load.spritesheet('img9', '../img/img9.png', { frameWidth: 300, frameHeight: 300 });
    this.load.spritesheet('img11', '../img/img11.png', { frameWidth: 600, frameHeight: 426 });
    this.load.spritesheet('img12', '../img/img12.png', { frameWidth: 600, frameHeight: 600 });
    this.load.spritesheet('img14', '../img/img14.png', { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('img15', '../img/img15.png', { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('img16', '../img/img16.png', { frameWidth: 333, frameHeight: 200 });
    this.load.spritesheet('img17', '../img/img17.png', { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('img18', '../img/img18.png', { frameWidth: 166, frameHeight: 200 });
    this.load.spritesheet('img19', '../img/img19.png', { frameWidth: 133, frameHeight: 200 });
    this.load.spritesheet('img20', '../img/img20.png', { frameWidth: 200, frameHeight: 500 });
    this.load.spritesheet('img21', '../img/img21.png', { frameWidth: 300, frameHeight: 250 });


    this.load.image('ok', '../img/tilde.png');
    this.load.audio('musicaFondo', '../audio/musica.mp3');
    this.load.audio('magia', '../audio/Accept.mp3');
  };
  crearAnimacionClick(nombreSprite) {
    this.anims.create({
      key: `${nombreSprite}_click`, // nombre dinámico
      frames: this.anims.generateFrameNumbers(nombreSprite, { start: 0, end: 2 }),
      frameRate: 7,
      repeat: 1,
    });
  }

  create() {
    // this.musica = this.sound.add('musicaFondo', { loop: true, volume: 0.2, duration: 2000 });

    // this.musica.play();
    this.crearAnimacionClick('img4');
    this.crearAnimacionClick('img2');
    this.crearAnimacionClick('img5');
    this.crearAnimacionClick('img1')
    this.crearAnimacionClick('img3');
    this.crearAnimacionClick('img6');
    this.crearAnimacionClick('img7');
    this.crearAnimacionClick('img8');
    this.crearAnimacionClick('img9');
    this.crearAnimacionClick('img10');
    this.crearAnimacionClick('img11');
    this.crearAnimacionClick('img12');
    this.crearAnimacionClick('img14');
    this.crearAnimacionClick('img15');
    this.crearAnimacionClick('img16');
    this.crearAnimacionClick('img17');
    this.crearAnimacionClick('img18');
    this.crearAnimacionClick('img19');
    this.crearAnimacionClick('img20');
    this.crearAnimacionClick('img21');
    this.sound.unlock();

    const fondo = this.add.sprite(0, 122, 'fondo');
    //const fondo2 = this.add.sprite(0, 120, 'fondo2');
    // const fondo3 = this.add.sprite(0, 120, 'fondo3');
    fondo.setScale(0.85);
    fondo.setOrigin(0, 0);

    // fondo2.setOrigin(0, 0);
    // fondo2.setScale(0.90);

    //fondo3.setScale(0.90);
    //fondo3.setOrigin(0, 0);
    this.imagenesPorNivel = {
      1: { fondo: 'fondo', images: ['img1', 'img2', 'img3', "img4", "img5"] },
      2: { fondo: 'fondo2', images: ['img6', 'img7', 'img8', "img9", "img11", "img12"] },
    }
    const images = ['img1', 'img2', 'img3', "img4", "img5"];
    const images2 = ['img6', 'img7', 'img8', "img9", "img11", "img12"];
    const images3 = ['img14', 'img15', 'img16', "img17", "img18", "img19", "img20", "img21"];
    //calcular limites de fondo
    // const left = fondo.x - fondo.displayWidth * fondo.originX;
    // const right = fondo.x + fondo.displayWidth * (1 - fondo.originX);
    // const top = fondo.y - fondo.displayHeight * fondo.originY;
    // const bottom = fondo.y + fondo.displayHeight * (1 - fondo.originY);
//

    // const graphics = this.add.graphics();
    // graphics.lineStyle(2, 0xff0000);
    // graphics.strokeRect(left, top, right - left, bottom - top);
    // graphics.strokeRect(0, 0, this.sys.canvas.width, this.sys.canvas.height);
    let ubicaciony = 950;
    let ubicacionx = 100;



    //this.mostrarSprites(images2, left, right, top, bottom);
    // this.mostrarSprites(images3, fondo3);
    this.mostrarSprites(images, fondo);


    //resize();
    // window.addEventListener('resize', resize);
  }


  mostrarSprites(sprites, fondo) {
    const left = fondo.x - fondo.displayWidth * fondo.originX;
    const right = fondo.x + fondo.displayWidth * (1 - fondo.originX);
    const top = fondo.y - fondo.displayHeight * fondo.originY;
    const bottom = fondo.y + fondo.displayHeight * (1 - fondo.originY);




    const usedPositions = [];
    let ubicaciony = 995;
    let ubicacionx = 15;

    const maxWidthS = 100;
    const maxHeightS = 100;

    const maxWidth = 90;
    const maxHeight = 90;
    sprites.forEach((key) => {
      let x, y;
      let tries = 0;

      do {
        x = Phaser.Math.Between(left + 50, right - 50);
        y = Phaser.Math.Between(top + 50, bottom - 50);
        tries++;

      } while (isTooClose(x, y, usedPositions) && tries < 100);

      usedPositions.push({ x, y });

      // Imagenes para buscar y miniaturas
      const sprite = this.physics.add.sprite(x, y, key).setInteractive();
      const imagenes = this.add.sprite(ubicaciony, ubicacionx, key).setOrigin(0);

      const scaleX = maxWidthS / sprite.width;
      const scaleY = maxHeightS / sprite.height;
      const scale = Math.min(scaleX, scaleY);


      const scaleXI = maxWidth / sprite.width;
      const scaleYI = maxHeight / sprite.height;
      const scaleI = Math.min(scaleXI, scaleYI);

      sprite.setScale(scale);
      imagenes.setScale(scaleI);


      ubicacionx += 85;



      //Evento pointerdown para cada sprite
      sprite.on('pointerdown', () => {
        sprite.play(`${key}_click`); // nombre correcto
        this.sound.play('magia', { volume: 0.2 });
        sprite.on('animationcomplete', () => sprite.destroy());
        this.add.sprite(imagenes.x + imagenes.displayWidth / 2, imagenes.y + imagenes.displayHeight / 2, 'ok').setScale(0.2);

      });
    })

  }
}
function isTooClose(x, y, positions) {
  const minDistance = 150; // distancia mínima entre sprites
  for (let pos of positions) {
    const distance = Phaser.Math.Distance.Between(x, y, pos.x, pos.y);
    if (distance < minDistance) {
      return true;
    }
  }
  return false;
}

function resize() {
  const canvas = document.querySelector("canvas");
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const windowRatio = windowWidth / windowHeight;
  const gameRatio = config.width / config.height;
  if (windowRatio < gameRatio) {
    canvas.style.width = `${windowWidth}px`;
    canvas.style.height = `${windowWidth / gameRatio}px`;
  } else {
    canvas.style.width = `${windowHeight * gameRatio}px`;
    canvas.style.height = `${windowHeight}px`;
  }
}

const config = {
  type: Phaser.AUTO,
  width: 1080,
  height: 700,
  backgroundColor: '#617f81',
  scene: Escena,
  physics: {
    default: 'arcade'
  },
};

new Phaser.Game(config);