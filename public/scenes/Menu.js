export default class menu extends Phaser.Scene {
    constructor() {
        super({ key: 'menu' })

    }

    preload() {
        this.load.image("pasto", "../img/pasto2.png")
        this.load.image("fondoNube", "../img/fondoNube.png")
        this.load.image("logrosFondo", "../img/fondo_menu.png")
        this.load.image("logroTotoro", "../img/logroTotoro.png")
        this.load.image("logroHowl", "../img/logroHowl.png")
        this.load.image("logroChihiro", "../img/logroChihiri.png")
        this.load.image("logroPonyo", "../img/logroPonyo.png")
            this.load.image("play", "../img/play.png")
    }


    create(data) {
        const canvaWidth = this.sys.game.config.width;
        const canvaHeight = this.sys.game.config.height;
 const usuario = this.registry.get("usuario");
      

        this.nivelKey = data.nivelKey;
        var text = this.add.text(200, 200, "hola")
        const nube = this.add.image(canvaWidth / 2 - 5, (canvaHeight / 2), "fondoNube").setOrigin(0.5, 0.5).setScale(1.4);
        const logrosFondo = this.add.image(canvaWidth / 2 - 5, (canvaHeight / 2), "logrosFondo").setOrigin(0.5, 0.5).setScale(1.2);
        var button = null;
        button = this.add.image(canvaWidth  - 420,
      650, "play" ).setOrigin(0.5).setScale(0.2).setAlpha(0.5);;


        button.setInteractive({ useHandCursor: true });

        
        button.on('pointerdown', () => {
            // const nube = this.add.image(canvaWidth / 2, (canvaHeight / 2), "fondoNube").setOrigin(0.5, 0.5).setScale(1.3);
            //   var text= this.add.text(500,200, `${this.timer.data}`)

            this.scene.resume(this.nivelKey);
            this.scene.stop();

        })

          this.usuarioText = this.add.text(canvaWidth / 2+60,
      35, `${usuario.nombre}`, {
      fontSize: "55px",
      color: '#252121ff',
       fontFamily: "'MuseoModerno', sans-serif",
      fontStyle: "bold"
          }).setOrigin(1, 0).setDepth(1);
        
        this.add.text(canvaWidth / 2 - 250, (canvaHeight / 2 - 200), "Niveles Superados", {
               fontFamily: "'MuseoModerno', sans-serif",
            fontSize: '50px',
          color: '#252121ff',
            align: 'center',
            fixedWidth: 150,}).setPadding(12).setOrigin(0.5, 0.5);


        if (this.nivelKey == "Nivel 1") {
             this.add.text(canvaWidth / 2 -130, 140, "Nivel Actual: 1", {
               fontFamily: "'MuseoModerno', sans-serif",
            fontSize: '40px',
            color: '#252121ff',
            align: 'center',
            fixedWidth: 150,


        }).setPadding(12).setOrigin(0.5, 0.5);
        }
        if (this.nivelKey == "Nivel 2") {
            this.add.image(canvaWidth / 2 - 260, (canvaHeight / 2), "logroTotoro").setOrigin(0.5, 0.5).setScale(0.26);
            this.add.text(canvaWidth / 2 - 320, (canvaHeight / 2)+ 120, "Nivel 1", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
            fixedWidth: 150, }).setPadding(12).setOrigin(0.5, 0.5);
        
            this.add.text(canvaWidth / 2 - 130, 140, "Nivel Actual: 2", {
            fontFamily: "'MuseoModerno', sans-serif",
            fontSize: '40px',
            color: '#080808ff',
            align: 'center',
            fixedWidth: 150, }).setPadding(12).setOrigin(0.5, 0.5);
        }
        if (this.nivelKey == "Nivel 3") {
            this.add.image(canvaWidth / 2 - 260, (canvaHeight / 2), "logroTotoro").setOrigin(0.5, 0.5).setScale(0.26);
            this.add.image(canvaWidth / 2-20, (canvaHeight / 2), "logroHowl").setOrigin(0.5, 0.5).setScale(0.26);
            
            this.add.text(canvaWidth / 2 - 320, (canvaHeight / 2)+ 120, "Nivel 1", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
            fixedWidth: 150, }).setPadding(12).setOrigin(0.5, 0.5);

            this.add.text(canvaWidth / 2-75, (canvaHeight / 2)+ 120, "Nivel 2", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
            fixedWidth: 150, }).setPadding(12).setOrigin(0.5, 0.5);

            this.add.text(canvaWidth / 2 -130, 140, "Nivel Actual: 3", {
            fontFamily: "'MuseoModerno', sans-serif",
            fontSize: '40px',
            color: '#080808ff',
            align: 'center',
            fixedWidth: 150,


        }).setPadding(12).setOrigin(0.5, 0.5);
        }
        if (this.nivelKey == "Nivel 4") {

   this.add.text(canvaWidth / 2 -130, 140, "Nivel Actual: 4", {
            fontFamily: "'MuseoModerno', sans-serif",
            fontSize: '40px',
            color: '#080808ff',
            align: 'center',
            fixedWidth: 150,


        }).setPadding(12).setOrigin(0.5, 0.5);
          
            

           this.add.image(canvaWidth / 2 - 260, (canvaHeight / 2), "logroTotoro").setOrigin(0.5, 0.5).setScale(0.26);
           this.add.image(canvaWidth / 2-100, (canvaHeight / 2), "logroHowl").setOrigin(0.5, 0.5).setScale(0.26);
            this.add.image(canvaWidth / 2 + 90, (canvaHeight / 2), "logroChihiro").setOrigin(0.5, 0.5).setScale(0.26);
           
                this.add.text(canvaWidth / 2 - 320, (canvaHeight / 2)+ 120, "Nivel 1", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
            fixedWidth: 150, }).setPadding(12).setOrigin(0.5, 0.5);

            this.add.text(canvaWidth / 2-130,  (canvaHeight / 2)+ 120, "Nivel 2", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
                fixedWidth: 150,
            }).setPadding(12).setOrigin(0.5, 0.5);

             this.add.text(canvaWidth / 2 + 60, (canvaHeight / 2)+ 120, "Nivel 3", {
            fontSize: '22px',
            color: '#000000ff',
            align: 'center',
                fixedWidth: 150,
            }).setPadding(12).setOrigin(0.5, 0.5);
            

          
        }
        if (this.nivelKey == "Final") {
            
                  this.add.text(canvaWidth / 2 - 255, (canvaHeight / 2 - 340), "Felicitaciones!!!", {
            fontSize: '55px',
            color: '#080808ff',
            align: 'center',
            fixedWidth: 150,
                  }).setPadding(12).setOrigin(0.5, 0.5);
            
                this.add.text(canvaWidth / 2 - 250, (canvaHeight / 2 + 200), "Completaste el Mundo Uno", {
            fontSize: '50px',
            color: '#080808ff',
            align: 'center',
            fixedWidth: 150,
              }).setPadding(12).setOrigin(0.5, 0.5);
              this.add.image(canvaWidth / 2 + 260, (canvaHeight / 2), "logroPonyo").setOrigin(0.5, 0.5).setScale(0.26);
        }
    }

}