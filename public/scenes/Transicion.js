export default class Transicion extends Phaser.Scene {
    constructor() {
        super({ key: 'transicion' });
    }

    preload() {
        // CARGA DE SPRITESHEETS NECESARIOS PARA LA TRANSICIÓN
        this.load.spritesheet('totoro', '../img/totoro.png', { frameWidth: 150, frameHeight: 150 });
        this.load.spritesheet('totoroAzul', '../img/totoroA.png', { frameWidth: 426, frameHeight: 512 });
        this.load.spritesheet('totoroGrande', '../img/totoroGrande2.png', { frameWidth: 320, frameHeight: 426 });

        // CARGA DE FONDO
        this.load.image("pasto", "../img/pasto2.png");
    }

    create(data) {

        //TAMAÑO DEL CANVAS
        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;

        //AGREGAR FONDO
        const pasto = this.add
            .image(canvaWidth / 2, canvaHeight / 2, "pasto")
            .setOrigin(0.5)
            .setScale(1);

        // TEXTO DE LA SIGUIENTE ESCENA
        const texto = this.add.text(
            650,
            250,
            `${data.siguiente}`,
            {
                fontFamily: '"Victor Mono", monospace',
                fontSize: '80px',
                color: '#3b6c47ff',
                fontFamily: 'Georgia'
            }
        ).setOrigin(0.5);

        // CAMBIAR A LA SIGUIENTE ESCENA LUEGO DE 2.5 SEGUNDOS
        this.time.delayedCall(2500, () => {
            this.scene.start(data.siguiente);
            console.log(data.siguiente);
        });

        // ANIMACIÓN SEGÚN EL VALOR DE data.actual
        if (data.actual == 1) {

            // TOTORO PEQUEÑO
            const totoro = this.add.sprite(650, 790, 'totoro').setScale(1.1);
            this.crearAnimaciones("totoro");
            totoro.play('totoro');

        } else if (data.actual == 2) {

            // TOTORO AZUL
            const totoroAzul = this.add.sprite(650, 725, 'totoroAzul').setScale(0.4);
            this.crearAnimaciones("totoroAzul");
            totoroAzul.play('totoroAzul');

        } else if (data.actual == 3) {

            // TOTORO GRANDE SIN CAMBIO DE ESCENA AUTOMÁTICO
            const totoroGrande = this.add.sprite(650, 630, 'totoroGrande').setScale(1.1);
            this.crearAnimaciones("totoroGrande");
            totoroGrande.play("totoroGrande");

            totoroGrande.on("animationcomplete", (anim) => {
                if (anim.key === "totoroGrande") {
                    console.log("Animación terminada, cambiando de escena");
                }
            });

        } else if (data.actual === 4) {

            // TOTORO GRANDE CON CAMBIO A menuInicio
            const totoroGrande = this.add.sprite(650, 610, 'totoroGrande').setScale(1.1);
            this.crearAnimaciones("totoroGrande");
            totoroGrande.play("totoroGrande");

            totoroGrande.on("animationcomplete", (anim) => {
                if (anim.key === "totoroGrande") {
                    console.log("Animación terminada, cambiando de escena");
                    this.scene.start("menuInicio");
                }
            });
        }

        // GUARDAR PROGRESO EN EL SERVIDOR
        guardarProgreso(data);
    }

    crearAnimaciones(nombreSprite) {
        // CREAR ANIMACIÓN DINÁMICA SEGÚN EL SPRITE RECIBIDO
        this.anims.create({
            key: `${nombreSprite}`,
            frames: this.anims.generateFrameNumbers(nombreSprite, { start: 0, end: 2 }),
            frameRate: 7,
            repeat: 4,
        });
    }
}

function guardarProgreso(data) {
    // FUNCIÓN PARA ENVIAR EL PROGRESO ACTUAL AL SERVIDOR

    var mundo = null;

    console.log(data.actual + " nivel ");

    // DEFINIR MUNDO SI EL NIVEL SUPERA O IGUALA 4
    if (data.actual >= 4) {
        mundo = 1;
    }

    console.log("Enviando progreso:", { nivel: data.actual + 1, mundo });

    // PETICIÓN AL SERVIDOR
    fetch("/progreso/guardarProgreso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nivel: data.actual + 1, mundo })
    })
        .then(res => res.json())
        .catch(err => console.error("Error al guardar progreso:", err));
}
