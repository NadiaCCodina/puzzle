export default class Transicion extends Phaser.Scene {
    constructor() {
        super({ key: 'transicion' });
    }

    preload() {
        this.load.spritesheet('totoro', '../img/totoro.png', { frameWidth: 150, frameHeight: 150 });
        this.load.spritesheet('totoroAzul', '../img/totoroA.png', { frameWidth: 426, frameHeight: 512 });
        this.load.spritesheet('totoroGrande', '../img/totoroGrande2.png', { frameWidth: 320, frameHeight: 426 });
        this.load.image("pasto", "../img/pasto2.png")
    }

    create(data) {


        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;
        const pasto = this.add.image(canvaWidth / 2, (canvaHeight / 2) + 250, "pasto").setOrigin(0.5, 0.5).setScale(1.2);


        const texto = this.add.text(650, 350, `${data.siguiente}`, {
            fontSize: '80px',
            color: '#fff',
            fontFamily: 'Georgia'
        }).setOrigin(0.5);



        this.time.delayedCall(2500, () => {
            this.scene.start(data.siguiente);
              
                     console.log(data.siguiente);
        });
        if (data.actual == 1) {

            const totoro = this.add.sprite(650, 680, 'totoro').setScale(1.1);
            this.crearAnimaciones("totoro");
            totoro.play('totoro');
        } else { } if (data.actual == 2) {
            const totoroAzul = this.add.sprite(650, 680, 'totoroAzul').setScale(0.4);
            this.crearAnimaciones("totoroAzul");
            totoroAzul.play('totoroAzul');
        } else if (data.actual == 3) {
            const totoroGrande = this.add.sprite(650, 610, 'totoroGrande').setScale(1.1);
            this.crearAnimaciones("totoroGrande");
            totoroGrande.play("totoroGrande");

            totoroGrande.on("animationcomplete", (anim) => {
                if (anim.key === "totoroGrande") {
                    console.log("Animación terminada, cambiando de escena");
                 
                }

               
            });
        }else
            if (data.actual === 4) {
               const totoroGrande = this.add.sprite(650, 610, 'totoroGrande').setScale(1.1);
             this.crearAnimaciones("totoroGrande");
            totoroGrande.play("totoroGrande");

            totoroGrande.on("animationcomplete", (anim) => {
                if (anim.key === "totoroGrande") {
                    console.log("Animación terminada, cambiando de escena");
                    this.scene.start("menuInicio" );
                }

               
            });
                }



        guardarProgreso(data);

    }

    crearAnimaciones(nombreSprite) {
        this.anims.create({
            key: `${nombreSprite}`, // nombre dinámico
            frames: this.anims.generateFrameNumbers(nombreSprite, { start: 0, end: 2 }),
            frameRate: 7,
            repeat: 4,
        });
    }

}

function guardarProgreso(data) {
    fetch("/progreso/guardarProgreso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nivel: data.actual + 1 })
    })
        .then(res => res.json())

        .catch(err => console.error("Error al guardar progreso:", err));
}
