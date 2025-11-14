export default class Inicio extends Phaser.Scene {
    constructor() {
        super({ key: 'inicio' });
    }

    preload() {
        // CARGA DE IMÁGENES NECESARIAS PARA LA ESCENA
        this.load.image("cuaderno", "../img/cuadernoHome.png");
        this.load.image("fondoNube", "../img/fondoPasto.png");
        this.load.image("logrosFondo", "../img/logrosPuzzle.png");
        this.load.image("play", "../img/jugar.PNG");
        this.load.image('ok', '../img/ok.png');
    }

    async create() {
        // OBTENER MEDIDAS DEL CANVAS
        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;

        // CARGAR PROGRESO DEL USUARIO
        await this.cargarProgreso();

        // ESPERAR A QUE LAS FUENTES ESTÉN DISPONIBLES
        await document.fonts.ready;

        // OBTENER DATOS DESDE EL REGISTRY
        const usuario = this.registry.get("usuario");
        const progreso = this.registry.get("progreso");
        console.log("Progreso menu:", progreso);



        // AGREGAR IMAGEN DE FONDO
        const nube = this.add
            .image(canvaWidth / 2 - 5, canvaHeight / 2, "fondoNube")
            .setOrigin(0.5, 0.5)
            .setScale(1.1);

        // AGREGAR CUADERNO CENTRAL
        const cuaderno = this.add
            .image(canvaWidth / 2, canvaHeight / 2, "cuaderno")
            .setOrigin(0.5, 0.5)
            .setScale(1);

        // AGREGAR NOMBRE DEL USUARIO
        const text = this.add.text(
            canvaWidth / 2 + 280,
            canvaHeight / 2,
            `${usuario.nombre}`,
            {
                fontSize: "45px",
                color: '#5a431dff',
                fontFamily: '"Courier Prime", monospace'
            }
        )
        .setScale(1)
        .setOrigin(0.5);

        // BOTÓN DE JUGAR
        const jugar = this.add
            .image(canvaWidth / 2 - 5 + 280, canvaHeight / 2 + 200, "play")
            .setOrigin(0.5, 0.5)
            .setScale(1.5)
            .setInteractive({ useHandCursor: true });

        // EVENTO DE CLICK EN EL BOTÓN
        jugar.on('pointerdown', () => {
            this.scene.start("menuInicio");
        });
    }

    async cargarProgreso() {
        // FUNCIÓN PARA SOLICITAR PROGRESO AL SERVIDOR
        try {
            const res = await fetch("/progreso", {
                method: "GET",
                credentials: "include",
            });

            if (!res.ok) throw new Error("Error al obtener progreso");

            const data = await res.json();
            console.log("Inicio cargar progreso ", data);

            // GUARDAR DATOS EN EL REGISTRY
            this.registry.set("usuario", data.usuario);
            this.registry.set("progreso", data.progreso);
        } catch (err) {
            console.error("Error cargando progreso:", err);
        }
    }
}
