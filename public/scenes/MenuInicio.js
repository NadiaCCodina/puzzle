export default class MenuInicio extends Phaser.Scene {
    constructor() {
        super({ key: 'menuInicio' })

    }

    preload() {
        this.load.image("pasto", "../img/pasto2.png")
        this.load.image("fondoNube", "../img/fondoNube.png")
        this.load.image("logrosFondo", "../img/logrosPuzzle.png")
        this.load.image("logroTotoro", "../img/logroTotoro.png")
        this.load.image("logroHowl", "../img/logroHowl.png")
        this.load.image("logroChihiro", "../img/logroChihiri.png")
        this.load.image("logroPonyo", "../img/logroPonyo.png")
        this.load.image("play", "../img/play.png")
        this.load.image("play1", "../img/mundoUno.png")
        this.load.image("play2", "../img/mundo2.png")
        this.load.image('ok', '../img/ok.png');
        this.load.image('nota', '../img/nota1.png');
    }


    async create(data, fin) {


        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;

        await this.cargarProgreso();

        const usuario = this.registry.get("usuario");
        const progreso = this.registry.get("progreso")
        console.log("Progreso menu:", progreso);
        this.nivelKey = data.nivelKey;
        var text = this.add.text(200, 200, "hola")
        const nube = this.add.image(canvaWidth / 2 - 5, (canvaHeight / 2), "fondoNube").setOrigin(0.5, 0.5).setScale(1.4);
        //const logrosFondo = this.add.image(canvaWidth / 2 - 5, (canvaHeight / 2), "logrosFondo").setOrigin(0.5, 0.5).setScale(1.2);
        var button = null;
        var button2 = null;
        this.add.text(165, 225, "Mundo  Uno", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '42px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setDepth(1)

        this.add.text(767, 225, "Mundo  Dos", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '42px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5).setDepth(1)
        this.button2 = this.add.image(970,
            500, "play2").setOrigin(0.5).setScale(1.4)
        this.button2.setInteractive({ useHandCursor: true });
        this.button2.on('pointerover', () => {
            this.button2.setScale(1.42);
        });

        this.button2.on('pointerout', () => {
            this.button2.setScale(1.4);
        });
        this.button2.on('pointerdown', () => {
             this.button2.off('pointerover');
            this.button2.off('pointerout');
            this.button2.disableInteractive();
            this.button.disableInteractive();
            if (progreso.nivelActual < 5) {
                  const nota = this.add.image(970, 550, "nota").setOrigin(0.5, 0.5).setScale(1).setAlpha(0.9);;
        var notaNivel2 = this.add.text(870, 520, "Debes completar\n el\n  Mundo Uno", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '25px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5)
            }else{ this.nota("Deseas jugar\n en este mundo?", "Nivel 5", 600);} 
        })


        this.button = this.add.image(370,
            500, "play1").setOrigin(0.5).setScale(1.4)

        this.button.setInteractive({ useHandCursor: true });
        this.button.on('pointerover', () => {
            this.button.setScale(1.42);
        });

        this.button.on('pointerout', () => {
            this.button.setScale(1.4);
        });
        this.button.on('pointerdown', () => {
            this.button.off('pointerover');
            this.button.off('pointerout');
            this.button.disableInteractive();
            this.button2.disableInteractive();
            if(this.notaNivel2){this.notaNivel2.destroy();}
           
            // const nube = this.add.image(canvaWidth / 2, (canvaHeight / 2), "fondoNube").setOrigin(0.5, 0.5).setScale(1.3);
            //   var text= this.add.text(500,200, `${this.timer.data}`)
            if (progreso == null) {
                this.nota("Deseas jugar\n en este mundo?", "Nivel 1",0);
                //this.scene.start("Nivel 1");
            } else if (progreso.nivelActual >= 5) {
                this.nota("Deseas volver\n a empezar\n este mundo?", "Nivel 1",0)
            } else {
                console.log(`Nivel ${progreso.nivelActual}`)
                this.nota("Deseas continuar\n en este mundo?", `Nivel ${progreso.nivelActual}`,0);


            }

        })
        this.add.text(canvaWidth / 2 - 170, 60, "Bienvenidx", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '50px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setPadding(12).setOrigin(0.5, 0.5);

        this.usuarioText = this.add.text(canvaWidth / 2 + 60,
            110, `${usuario.nombre}`, {
            fontSize: "55px",
            color: '#252121ff',
            fontFamily: '"Victor Mono", monospace',
            fontStyle: "bold"
        }).setOrigin(1, 0).setDepth(1);



        if (progreso != null) {
            if (progreso.nivelActual == 2) {
                this.add.image(265, 405, "logroTotoro").setOrigin(0.5, 0.5).setScale(0.3);
            }
            if (progreso.nivelActual == 3) {
                this.add.image(265, 405, "logroTotoro").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(492, 400, "logroHowl").setOrigin(0.5, 0.5).setScale(0.3);
            }
            if (progreso.nivelActual == 4) {
                this.add.image(245, 660, "logroChihiro").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(265, 405, "logroTotoro").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(492, 400, "logroHowl").setOrigin(0.5, 0.5).setScale(0.3);
            }

            if (progreso.nivelActual >= 5) {
                this.add.image(245, 660, "logroChihiro").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(265, 405, "logroTotoro").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(492, 400, "logroHowl").setOrigin(0.5, 0.5).setScale(0.3);
                this.add.image(492, 665, "logroPonyo").setOrigin(0.5, 0.5).setScale(0.3);
            }
        }

    }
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
    nota(mensaje, nivel, distancia) {
        const nota = this.add.image(370+distancia, 550, "nota").setOrigin(0.5, 0.5).setScale(1).setAlpha(0.9);;
        var notaTexto = this.add.text(270+distancia, 500, mensaje, {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '25px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5)
        var si = this.add.text(320+distancia, 600, "SI", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '25px',
            color: '#ffffffff',
            backgroundColor: '#4b6146ff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5)
        si.setInteractive();

        var no = this.add.text(380+distancia, 600, "NO", {
            fontFamily: '"Victor Mono", monospace',
            fontSize: '25px',
            color: '#ffffffff',
            backgroundColor: '#4c3c3cff',
            align: 'center',
            fixedWidth: 150,
        }).setOrigin(0.5)

        no.setInteractive();
        si.on("pointerdown", () => {
            this.scene.start(nivel);
        })
        no.on("pointerdown", () => {
            si.destroy();
            no.destroy();
            nota.destroy();
            notaTexto.destroy();
            this.button2.setInteractive();
            this.button2.on('pointerover', () => {
                this.button2.setScale(1.42);
            });

            this.button2.on('pointerout', () => {
                this.button2.setScale(1.4);
            });

            this.button.setInteractive();
            this.button.on('pointerover', () => {
                this.button.setScale(1.42);
            });

            this.button.on('pointerout', () => {
                this.button.setScale(1.4);
            });

        })
    }

}
