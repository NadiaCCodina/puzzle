export default class MenuInicio extends Phaser.Scene {
    constructor() {
        super({ key: 'menuInicio' });
    }

    preload() {
        // CARGA DE IMÁGENES DEL JUEGO
        this.load.image("pasto", "../img/pasto2.png");
        this.load.image("fondoNube", "../img/fondoPasto.png");
        this.load.image("logrosFondo", "../img/logrosPuzzle.png");
        this.load.image("logroTotoro", "../img/logroTotoro.png");
        this.load.image("logroHowl", "../img/logroHowl.png");
        this.load.image("logroChihiro", "../img/logroChihiri.png");
        this.load.image("logroPonyo", "../img/logroPonyo.png");
        this.load.image("play", "../img/play.png");
        this.load.image("play1", "../img/notaGhibli.png");
        this.load.image("play2", "../img/notaJuegos.png");
        this.load.image("ok", "../img/ok.png");
        this.load.image("nota", "../img/nota1.png");
        this.load.image("logroMario", "../img/logroMario.png");
        this.load.image("hoja", "../img/hojacuaderno.png");
        this.load.image("salir", "../img/salir.PNG");
        this.load.image("washi1", "../img/washi_verde.PNG");
        this.load.image("washi2", "../img/washi_rosa.PNG");
        this.load.image("cartel", "../img/cartel1.png");
        
    }

    async create(data, fin) {
        if (this.game.musica && this.game.musica.isPlaying) {
            this.game.musica.stop();
        }
        // DIMENSIONES DEL CANVAS
        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;

        // SE CARGA EL PROGRESO DESDE EL SERVIDOR
        await this.cargarProgreso();

        // SE OBTIENEN LOS DATOS DE USUARIO Y PROGRESO DEL REGISTRY
        const usuario = this.registry.get("usuario");
        const progreso = this.registry.get("progreso");
        console.log("Progreso menu:", progreso);

        this.nivelKey = data.nivelKey;

        // FONDO PRINCIPAL
        this.add.image(canvaWidth / 2 - 5, canvaHeight / 2, "fondoNube")
            .setOrigin(0.5)
            .setScale(1.1);

        // TÍTULOS DE LOS MUNDOS
        this.add.image(360, 250, "washi1")
            .setDepth(1)
            .setScale(0.4)
            .setAlpha(0.5)
        this.add.text(205, 250, "Cuaderno Uno", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '42px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setDepth(1);

        this.add.image(985, 250, "washi2")
            .setDepth(1)
            .setScale(1.3)
            .setAlpha(0.5)
        this.add.text(810, 250, "Cuaderno Dos", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '42px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setDepth(1);

        // BOTÓN DEL MUNDO DOS
        this.add.image(950, 500, "hoja").setScale(0.8)
        this.add.image(340, 500, "hoja").setScale(0.8)
        this.button2 = this.add.image(970, 500, "play2")
            .setOrigin(0.5)
            .setScale(1)
            .setAlpha(0.6)
            .setInteractive({ useHandCursor: true });

        this.button2.on('pointerover', () => this.button2.setScale(1.05));
        this.button2.on('pointerout', () => this.button2.setScale(1));

        this.button2.on('pointerdown', () => {
            this.button2.off('pointerover');
            this.button2.off('pointerout');
            this.button2.disableInteractive();

            // SI EL MUNDO 1 NO ESTÁ COMPLETADO, SE MUESTRA UNA NOTA DE AVISO
            if (progreso.mundo == null) {
                var nota2 = this.add.image(970, 550, "nota")
                    .setOrigin(0.5)
                    .setScale(1)
                    .setAlpha(0.9);

                this.add.text(840, 530, "Debes completar\nel\nMundo Uno", {
                    fontFamily: '"Courier Prime", monospace',
                    fontSize: '32px',
                    color: '#252121ff',
                    align: 'center',
                    fixedWidth: 150,
                }).setOrigin(0.5);

            } else {
                // SI YA TERMINÓ EL MUNDO UNO, SE PUEDE INGRESAR AL DOS
                this.nota("Deseas jugar\n en este mundo?", "Nivel 5", 600);
                this.button.disableInteractive();
            }
        });

        // BOTÓN DEL MUNDO UNO
        this.button = this.add.image(370, 500, "play1")
            .setOrigin(0.5)
            .setScale(1)
            .setAlpha(0.6)
            .setInteractive({ useHandCursor: true });

        this.button.on('pointerover', () => this.button.setScale(1.05));
        this.button.on('pointerout', () => this.button.setScale(1));

        // DESACTIVA INTERACTIVIDAD SI YA COMPLETÓ TODOS LOS NIVELES
        if (progreso.nivelActual >= 5) {
            this.button.disableInteractive();
            this.button.off('pointerover');
            this.button.off('pointerout');
        }

        // CLICK EN BOTÓN DEL MUNDO UNO
        this.button.on('pointerdown', () => {
            this.button.off('pointerover');
            this.button.off('pointerout');
            this.button.disableInteractive();
            this.button2.disableInteractive();

            if (this.notaNivel2) this.notaNivel2.destroy();
            if (this.nota2) this.nota2.destroy();

            // SELECCIÓN SEGÚN EL NIVEL ACTUAL
            if (progreso.nivelActual == 1) {
                this.nota("Deseas jugar\n en este mundo?", "Nivel 1", 0);
            } else if (progreso.nivelActual >= 5) {
                // NO HACE NADA, YA COMPLETÓ TODOS
            } else {
                console.log(`Nivel ${progreso.nivelActual}`);
                this.nota("Deseas continuar\n en este mundo?", `Nivel ${progreso.nivelActual}`, 0);
            }
        });

        // TEXTO DE BIENVENIDA
        this.add.image(canvaWidth / 2, 80, "cartel").setScale(0.4).setOrigin(0.5, 0.5).setAlpha(0.5)
        this.add.text(canvaWidth / 2 - 155, 50, "Bienvenidx", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '50px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setPadding(12).setOrigin(0.5);

        // NOMBRE DEL USUARIO
        this.usuarioText = this.add.text(canvaWidth / 2 + 60, 90, `${usuario.nombre}`, {
            fontSize: "60px",
            color: '#252121ff',
            fontFamily: '"Courier Prime", monospace',

        }).setOrigin(1, 0).setDepth(1);

        //LOGOUT
        const logoutBtn = this.add.image(1155, 850, "salir")
            .setInteractive()
            .setScale(1.1)
            .on("pointerdown", () => {

                fetch("/usuario/logout", {
                    method: "POST",
                    credentials: "include"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.ok) {
                            console.log("Logout correcto");
                            this.registry.set("usuario", null);
                            this.registry.set("progreso", null);

                            if (this.game.musica && this.game.musica.isPlaying) {
                                this.game.musica.stop();
                            }

                            this.scene.start("RegistroLoginScene");
                        }
                    })
                    .catch(err => console.error("Error logout:", err));
            });


        // DIBUJA LOS LOGROS SEGÚN EL NIVEL ALCANZADO
        if (progreso != null) {
            if (progreso.nivelActual == 2) {
                this.add.image(296, 415, "logroTotoro").setOrigin(0.5).setScale(0.238);
            }
            if (progreso.nivelActual == 3) {
                this.add.image(296, 415, "logroTotoro").setOrigin(0.5).setScale(0.238);
                this.add.image(458, 416, "logroHowl").setOrigin(0.5).setScale(0.238);
            }
            if (progreso.nivelActual == 4) {
                this.add.image(293, 603, "logroChihiro").setOrigin(0.5).setScale(0.238);
                this.add.image(296, 415, "logroTotoro").setOrigin(0.5).setScale(0.238);
                this.add.image(458, 416, "logroHowl").setOrigin(0.5).setScale(0.238);
            }
            if (progreso.nivelActual >= 5) {
                this.elegirNivel();
            }
            if (progreso.nivelActual == 6) {
                this.elegirNivel();
                this.add.image(890, 410, "logroMario").setOrigin(0.5).setScale(0.39);
            }
        }
    }

    // CARGA EL PROGRESO DEL USUARIO DESDE EL SERVIDOR
    async cargarProgreso() {
        try {
            const res = await fetch("/progreso", {
                method: "GET",
                credentials: "include",
            });

            if (!res.ok) throw new Error("Error al obtener progreso");

            const data = await res.json();
            this.registry.set("usuario", data.usuario);
            this.registry.set("progreso", data.progreso);
        } catch (err) {
            console.error("Error cargando progreso:", err);
        }
    }

    // MUESTRA LOS LOGROS COMO BOTONES INTERACTIVOS PARA ELEGIR NIVEL
    elegirNivel() {
        const chihiro = this.add.image(293, 603, "logroChihiro").setOrigin(0.5).setScale(0.238);
        chihiro.setInteractive({ useHandCursor: true });
        chihiro.on('pointerover', () => chihiro.setScale(0.3));
        chihiro.on('pointerout', () => chihiro.setScale(0.238));
        chihiro.on('pointerdown', () => this.scene.start("Nivel 3"));

        const totoro = this.add.image(298, 415, "logroTotoro").setOrigin(0.5).setScale(0.238);
        totoro.setInteractive({ useHandCursor: true });
        totoro.on('pointerover', () => totoro.setScale(0.3));
        totoro.on('pointerout', () => totoro.setScale(0.238));
        totoro.on('pointerdown', () => this.scene.start("Nivel 1"));

        const howl = this.add.image(458, 416, "logroHowl").setOrigin(0.5).setScale(0.238);
        howl.setInteractive({ useHandCursor: true });
        howl.on('pointerover', () => howl.setScale(0.3));
        howl.on('pointerout', () => howl.setScale(0.238));
        howl.on('pointerdown', () => this.scene.start("Nivel 2"));

        const ponyo = this.add.image(458, 603, "logroPonyo").setOrigin(0.5).setScale(0.238);
        ponyo.setInteractive({ useHandCursor: true });
        ponyo.on('pointerover', () => ponyo.setScale(0.3));
        ponyo.on('pointerout', () => ponyo.setScale(0.238));
        ponyo.on('pointerdown', () => this.scene.start("Nivel 4"));
    }

    // MUESTRA UNA NOTA DE CONFIRMACIÓN CON OPCIONES “SI / NO”
    nota(mensaje, nivel, distancia) {
        const nota = this.add.image(370 + distancia, 550, "nota")
            .setOrigin(0.5)
            .setScale(1)
            .setAlpha(0.9);

        const notaTexto = this.add.text(240 + distancia, 500, mensaje, {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '30px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5);

        const si = this.add.text(320 + distancia, 600, "SI", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '30px',
            color: '#ffffffff',
            backgroundColor: '#4b6146ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setInteractive();

        const no = this.add.text(380 + distancia, 600, "NO", {
            fontFamily: '"Courier Prime", monospace',
            fontSize: '30px',
            color: '#ffffffff',
            backgroundColor: '#4c3c3cff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setInteractive();

        // OPCIÓN “SI”: INICIA EL NIVEL SELECCIONADO
        si.on("pointerdown", () => this.scene.start(nivel));

        // OPCIÓN “NO”: CIERRA LA NOTA Y REACTIVA LOS BOTONES
        no.on("pointerdown", () => {
            si.destroy();
            no.destroy();
            nota.destroy();
            notaTexto.destroy();

            this.button2.setInteractive();
            this.button2.on('pointerover', () => this.button2.setScale(1));
            this.button2.on('pointerout', () => this.button2.setScale(1));

            this.button.setInteractive();
            this.button.on('pointerover', () => this.button.setScale(1.05));
            this.button.on('pointerout', () => this.button.setScale(1));
        });
    }
}
