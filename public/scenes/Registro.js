export default class RegistroLoginScene extends Phaser.Scene {
    constructor() {
        super({ key: "RegistroLoginScene" });
        // DEFINE SI ESTÁ EN MODO REGISTRO O LOGIN
        this.showingRegister = false;
    }

    preload() {
        // CARGA LA IMAGEN DE FONDO
        this.load.image("pasto", "../img/fondoPasto.png");
    }

    create() {
        const width = this.sys.game.config.width;
        const height = this.sys.game.config.height;

        // DIBUJA EL FONDO DE COLOR
        this.add.rectangle(width / 2, height / 2, width, height, 0x617f81);

        // AGREGA EL TÍTULO PRINCIPAL
        this.titleText = this.add.text(width / 2 - 15, height / 3, "INICIAR SESIÓN", {
            fontSize: "32px",
            color: "#fff"
        }).setOrigin(0.5);


        // AGREGA LA IMAGEN DE PASTO EN EL FONDO
        this.add.image(width / 2, (height / 2), "pasto").setOrigin(0.5, 0.5).setScale(1.2);

        // CREA LOS INPUTS Y BOTONES
        this.createForm();
    }

 createForm() {

    // ELIMINA INPUTS ANTERIORES
    this.clearInputs();

    // ANCHO DEL INPUT
    const inputWidth = 400;

    // --- FUNCION PARA CREAR INPUT CENTRADO ---
    const createCenteredInput = (placeholder, yOffset, type = "text") => {
        const input = document.createElement("input");
        input.type = type;
        input.placeholder = placeholder;

        input.style.cssText = `
            position: fixed;
            left: 50vw;
            top: calc(50vh + ${yOffset}px);
            transform: translate(-50%, -50%);
            width: ${inputWidth}px;
            padding: 12px;
            font-size: 18px;
            border-radius: 8px;
            border: 2px solid #3d3d3d;
            z-index: 10000;
        `;

        document.body.appendChild(input);
        return input;
    };

    // INPUT USUARIO/NOMBRE
    this.usernameInput = createCenteredInput(
        this.showingRegister ? "Nombre" : "Usuario o Email",
        -80
    );

    // INPUT EMAIL SOLO PARA REGISTRO
    if (this.showingRegister) {
        this.emailInput = createCenteredInput("Email", -30, "email");
    }

    // INPUT CONTRASEÑA
    this.passwordInput = createCenteredInput("Contraseña", 20, "password");

    // BOTON PRINCIPAL
    this.mainButton = this.add.text(
        this.sys.game.config.width / 2,
        this.sys.game.config.height / 2 + 120,
        this.showingRegister ? "REGISTRARSE" : "INICIAR SESIÓN",
        {
            fontSize: "24px",
            backgroundColor: "#5d8fb3",
            padding: { x: 20, y: 10 },
            color: "#fff"
        }
    ).setOrigin(0.5).setInteractive();

    this.mainButton.on("pointerdown", () => this.handleAction());

    // BOTON PARA CAMBIAR MODO
    this.toggleButton = this.add.text(
        this.sys.game.config.width / 2,
        this.sys.game.config.height / 2 + 160,
        this.showingRegister 
            ? "¿Ya tienes cuenta? Inicia sesión" 
            : "¿No tienes cuenta? Regístrate",
        {
            fontSize: "20px",
            color: "#000",
            textDecoration: "underline"
        }
    ).setOrigin(0.5).setInteractive();

    this.toggleButton.on("pointerdown", () => this.toggleMode());

    // MENSAJE
    if (!this.messageText || !this.messageText.scene) {
        this.messageText = this.add.text(
            this.sys.game.config.width / 2,
            this.sys.game.config.height / 2 + 210,
            "",
            { fontSize: "18px", color: "#ff0000" }
        ).setOrigin(0.5);
    } else {
        this.messageText.setText("");
    }

    // ENTER PARA ENVIAR
    this.passwordInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.handleAction();
    });
}


    toggleMode() {
        // CAMBIA ENTRE MODO REGISTRO Y LOGIN
        this.showingRegister = !this.showingRegister;
        this.titleText.setText(this.showingRegister ? "REGISTRO" : "INICIAR SESIÓN");
        if (this.mainButton) this.mainButton.destroy();
        if (this.toggleButton) this.toggleButton.destroy();
        this.createForm();
    }

    async handleAction() {
        // TOMA LOS DATOS DE LOS INPUTS
        const nombre = this.usernameInput?.value.trim() ?? "";
        const email = this.emailInput?.value.trim();
        const password = this.passwordInput?.value.trim() ?? "";

        // VALIDA QUE LOS CAMPOS ESTÉN COMPLETOS
        if (!nombre || !password || (this.showingRegister && !email)) {
            this.showMessage("Completa todos los campos", "#ff0000");
            return;
        }

        try {
            let data;
            let url;

            // DEFINE DATOS SEGÚN MODO
            if (this.showingRegister) {
                data = { nombre, email, password };
                url = "/usuario/registrar";
            } else {
                data = { email: nombre, password };
                url = "/usuario/login";
            }

            // ENVÍA LOS DATOS AL SERVIDOR
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            // SI TODO SALE BIEN
            if (response.ok) {
                const resData = await response.json();
                console.log("Progreso recibido:", resData.progreso);
                this.clearInputs();

                if (this.mainButton) this.mainButton.destroy();
                if (this.toggleButton) this.toggleButton.destroy();

                // GUARDA DATOS EN EL REGISTRO DE PHASER
                this.registry.set("usuario", resData.usuario);
                this.registry.set("progreso", resData.progreso);
                if (resData.progreso != null) {
                    this.registry.set("mundo", resData.progreso.mundo);
                    console.log("mundo login " + resData.progreso.mundo);
                }

                // SI ES LOGIN, VA A LA ESCENA DE INICIO
                if (!this.showingRegister) {
                    this.scene.start("inicio");
                    console.log("Usuario login:", resData.usuario);
                    console.log("Progreso login:", resData.progreso);
                } else {
                    // SI ES REGISTRO, MUESTRA MENSAJE Y VUELVE A LOGIN
                    this.showMessage("Registro exitoso. Ahora puedes iniciar sesión.", "#00aa00");
                    setTimeout(() => {
                        this.showingRegister = false;
                        this.scene.restart();
                    }, 1500);
                }
            } else {
                const text = await response.text();
                this.showMessage(text, "#ff0000");
            }
        } catch (err) {
            console.error(err);
            this.showMessage("Error de red o servidor.", "#ff0000");
        }
    }

    showMessage(text, color) {
        // MUESTRA MENSAJES DE ERROR O CONFIRMACIÓN
        if (!this.messageText || !this.messageText.scene) {
            const width = this.sys.game.config.width;
            const height = this.sys.game.config.height;
            this.messageText = this.add.text(width / 2, height / 2 + 180, text, { fontSize: "16px", color }).setOrigin(0.5);
        } else {
            this.messageText.setText(text).setColor(color);
        }
    }

    clearInputs() {
        // ELIMINA LOS INPUTS HTML DEL DOCUMENTO
        try {
            if (this.usernameInput) { document.body.removeChild(this.usernameInput); this.usernameInput = null; }
            if (this.emailInput) { document.body.removeChild(this.emailInput); this.emailInput = null; }
            if (this.passwordInput) { document.body.removeChild(this.passwordInput); this.passwordInput = null; }
        } catch (e) {
            this.usernameInput = null;
            this.emailInput = null;
            this.passwordInput = null;
        }
    }

    shutdown() {
        // SE LLAMA AL SALIR DE LA ESCENA PARA LIMPIAR INPUTS
        this.clearInputs();
    }
}
