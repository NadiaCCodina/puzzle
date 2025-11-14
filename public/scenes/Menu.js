export default class Menu extends Phaser.Scene {
    constructor() {
        super({ key: 'menu' });
    }

    preload() {
        // CARGA DE IMÁGENES
        this.load.image("pasto", "../img/pasto2.png");
        this.load.image("fondoNube", "../img/fondoNube.png");
        this.load.image("logrosFondo", "../img/fondo_menu.png");
        this.load.image("logroTotoro", "../img/logroTotoro.png");
        this.load.image("logroHowl", "../img/logroHowl.png");
        this.load.image("logroChihiro", "../img/logroChihiri.png");
        this.load.image("logroPonyo", "../img/logroPonyo.png");
        this.load.image("play", "../img/play.png");
        this.load.image("volver", "../img/volver.png");
        this.load.image("reanudar", "../img/reanudar.PNG");
    }

    create(data) {
        // VARIABLES BÁSICAS
        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;
        const usuario = this.registry.get("usuario");

        this.mundo = data.mundo;
        this.nivelKey = data.nivelKey;

        console.log("Mundo en pausa " + this.mundo);

        // FONDO Y DECORACIÓN
        this.add.image(canvaWidth / 2 - 5, canvaHeight / 2, "fondoNube").setOrigin(0.5).setScale(1.4);
        this.add.image(canvaWidth / 2 - 5, canvaHeight / 2, "logrosFondo").setOrigin(0.5).setScale(1.2);

        // TEXTO DE USUARIO
        this.usuarioText = this.add.text(canvaWidth / 2 + 60, 35, `${usuario.nombre}`, {
            fontSize: "55px",
            color: '#252121ff',
            fontFamily: '"Courier Prime", monospace',
            fontStyle: "bold"
        }).setOrigin(1, 0).setDepth(1);

        // TÍTULO
        this.add.text(canvaWidth / 2, canvaHeight / 2 - 150, "Niveles Superados", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '40px',
            color: '#252121ff',
            align: 'center'
        }).setPadding(12).setOrigin(0.5);

        // BOTÓN VOLVER AL MENÚ
        this.add.image(canvaWidth - 800, 650, "volver")
            .setOrigin(0.5)
            .setScale(1)
            .setInteractive()
            .on("pointerdown", () => {
                this.scene.stop(this.nivelKey);
                this.scene.stop();
                this.scene.start("menuInicio");
            });

        // BOTÓN REANUDAR
        const botonReanudar = this.add.image(canvaWidth - 500, 650, "reanudar")
            .setOrigin(0.5).setInteractive({ useHandCursor: true });

        botonReanudar.on('pointerdown', () => {
            this.scene.resume(this.nivelKey);
            this.scene.stop();
        });

        // CONTROL DE NIVELES
        this.mostrarNiveles(canvaWidth, canvaHeight);
    }

    // FUNCIÓN PARA MOSTRAR EL NIVEL ACTUAL
    nivelActual(nivel) {
        const canvaWidth = this.sys.game.config.width;
        this.add.text(canvaWidth / 2, 205, "Nivel Actual: " + nivel, {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '40px',
            color: '#080808ff',
            align: 'center'
        }).setPadding(12).setOrigin(0.5);
    }

    // FUNCIÓN PARA MOSTRAR LOGROS Y PROGRESO SEGÚN EL NIVEL
    mostrarNiveles(canvaWidth, canvaHeight) {
        const nivel = this.nivelKey;
        const agregarTexto = (x, y, texto) => {
            this.add.text(x, y, texto, {
                fontSize: '22px',
                color: '#000000ff',
                align: 'center',
                fixedWidth: 150
            }).setPadding(12).setOrigin(0.5);
        };

        // MUNDO COMPLETO

        if (this.mundo === 1 || nivel === 5) {
            console.log("entro al log de pausa")
            this.add.image(canvaWidth / 2 - 260, canvaHeight / 2, "logroTotoro").setOrigin(0.5).setScale(0.26);
            this.add.image(canvaWidth / 2 - 95, canvaHeight / 2, "logroHowl").setOrigin(0.5).setScale(0.26);
            this.add.image(canvaWidth / 2 + 85, canvaHeight / 2, "logroChihiro").setOrigin(0.5).setScale(0.26);
            this.add.image(canvaWidth / 2 + 260, canvaHeight / 2, "logroPonyo").setOrigin(0.5).setScale(0.26);
            agregarTexto(canvaWidth / 2 - 320, canvaHeight / 2 + 120, "Nivel 1");
            agregarTexto(canvaWidth / 2 - 130, canvaHeight / 2 + 120, "Nivel 2");
            agregarTexto(canvaWidth / 2 + 40, canvaHeight / 2 + 120, "Nivel 3");
            agregarTexto(canvaWidth / 2 + 200, canvaHeight / 2 + 120, "Nivel 4");
        } else {
            if (nivel === "Nivel 1") {
                this.nivelActual(1);
            }

            if (nivel === "Nivel 2") {
                this.add.image(canvaWidth / 2 - 260, canvaHeight / 2, "logroTotoro").setOrigin(0.5).setScale(0.26);
                agregarTexto(canvaWidth / 2 - 320, canvaHeight / 2 + 120, "Nivel 1");
                this.nivelActual(2);
            }

            if (nivel === "Nivel 3") {
                this.add.image(canvaWidth / 2 - 260, canvaHeight / 2, "logroTotoro").setOrigin(0.5).setScale(0.26);
                this.add.image(canvaWidth / 2 - 95, canvaHeight / 2, "logroHowl").setOrigin(0.5).setScale(0.26);
                agregarTexto(canvaWidth / 2 - 320, canvaHeight / 2 + 120, "Nivel 1");
                agregarTexto(canvaWidth / 2 - 135, canvaHeight / 2 + 120, "Nivel 2");
                this.nivelActual(3);
            }

            if (nivel === "Nivel 4") {
                this.add.image(canvaWidth / 2 - 260, canvaHeight / 2, "logroTotoro").setOrigin(0.5).setScale(0.26);
                this.add.image(canvaWidth / 2 - 95, canvaHeight / 2, "logroHowl").setOrigin(0.5).setScale(0.26);
                this.add.image(canvaWidth / 2 + 85, canvaHeight / 2, "logroChihiro").setOrigin(0.5).setScale(0.26);
                agregarTexto(canvaWidth / 2 - 320, canvaHeight / 2 + 120, "Nivel 1");
                agregarTexto(canvaWidth / 2 - 130, canvaHeight / 2 + 120, "Nivel 2");
                agregarTexto(canvaWidth / 2 + 60, canvaHeight / 2 + 120, "Nivel 3");
                this.nivelActual(4);
            }

        }
    }
}
