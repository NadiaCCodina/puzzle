export default class RegistroLoginScene extends Phaser.Scene {
    constructor() {
        super({ key: "RegistroLoginScene" });
        this.showingRegister = false;
    }
    preload() {
        this.load.image("pasto", "../img/pasto2.png")
    }
    create() {
        const width = this.sys.game.config.width;
        const height = this.sys.game.config.height;

        // Fondo (opcional)
        this.add.rectangle(width / 2, height / 2, width, height, 0x617f81);

        // Título
        this.titleText = this.add.text(width / 2-15, height / 3, "INICIAR SESIÓN", {
            fontSize: "32px",
            color: "#fff"
        }).setOrigin(0.5);

        // Crear formulario
        this.createForm();
        const pasto = this.add.image(width / 2, (height / 2) + 450, "pasto").setOrigin(0.5, 0.5).setScale(1.2);
    }

    createForm() {
        const width = this.sys.game.config.width;
        const height = this.sys.game.config.height;

        this.clearInputs();

        const inputWidth = 300;
        const inputLeft = width / 2 ;
        // Coordenadas verticales base (ajustá si querés)
        const usernameTop = height / 2 - 120;
        const emailTop = height / 2 - 80;
        const passwordTop = height / 2 + (this.showingRegister ? -40 : -50);

        // Username / Nombre
        this.usernameInput = document.createElement("input");
        this.usernameInput.type = "text";
        this.usernameInput.placeholder = this.showingRegister ? "Nombre" : "Usuario o Email";
        this.usernameInput.style.cssText = `
  position: absolute;
  left: ${inputLeft}px;
  top: ${usernameTop}px;
  width: ${inputWidth}px;
  padding: 10px;
  font-size: 16px;
  z-index: 1000;
`;
        document.body.appendChild(this.usernameInput);

        // Email solo para registro
        if (this.showingRegister) {
            this.emailInput = document.createElement("input");
            this.emailInput.type = "email";
            this.emailInput.placeholder = "Email";
            this.emailInput.style.cssText = `
  position: absolute;
  left: ${inputLeft}px;
  top: ${emailTop}px;
  width: ${inputWidth}px;
  padding: 10px;
  font-size: 16px;
  z-index: 1000;
`;
            document.body.appendChild(this.emailInput);
        }

        // Contraseña
        this.passwordInput = document.createElement("input");
        this.passwordInput.type = "password";
        this.passwordInput.placeholder = "Contraseña";
        this.passwordInput.style.cssText = `
  position: absolute;
  left: ${inputLeft}px;
  top: ${passwordTop}px;
  width: ${inputWidth}px;
  padding: 10px;
  font-size: 16px;
  z-index: 1000;
`;
        document.body.appendChild(this.passwordInput);

        // Botón principal
        this.mainButton = this.add.text(width / 2 - 30, height / 2 + 120, this.showingRegister ? "REGISTRARSE" : "INICIAR SESIÓN", {
            fontSize: "20px", backgroundColor: "#5d8fb3ff", padding: { x: 20, y: 10 }, color: "#fff"
        }).setOrigin(0.5).setInteractive();
        this.mainButton.on("pointerdown", () => this.handleAction());

        // Toggle entre login/registro
        this.toggleButton = this.add.text(width / 2-30, height / 2 + 160, this.showingRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate", {
            fontSize: "20px", color: "#000000ff", textDecoration: "underline"
        }).setOrigin(0.5).setInteractive();
        this.toggleButton.on("pointerdown", () => this.toggleMode());

        // Mensaje de error (lo creamos siempre, no lo destruimos hasta que sea necesario)
        if (!this.messageText || !this.messageText.scene) {
            this.messageText = this.add.text(width / 2, height / 2 + 180, "", { fontSize: "16px", color: "#ff0000" }).setOrigin(0.5);
        } else {
            this.messageText.setText("");
        }

        // Enter para enviar
        this.passwordInput.addEventListener("keypress", (e) => { if (e.key === "Enter") this.handleAction() });
    }

    toggleMode() {
        this.showingRegister = !this.showingRegister;
        this.titleText.setText(this.showingRegister ? "REGISTRO" : "INICIAR SESIÓN");
        if (this.mainButton) this.mainButton.destroy();
        if (this.toggleButton) this.toggleButton.destroy();
        // recreamos formulario (createForm hará clearInputs y recreará messageText si hace falta)
        this.createForm();
    }

    async handleAction() {
        const nombre = this.usernameInput?.value.trim() ?? "";
        const email = this.emailInput?.value.trim();
        const password = this.passwordInput?.value.trim() ?? "";

        if (!nombre || !password || (this.showingRegister && !email)) {
            this.showMessage("Completa todos los campos", "#ff0000");
            return;
        }

        try {
            let data;
            let url;

            if (this.showingRegister) {
                data = { nombre, email, password };
                url = "/usuario/registrar";
            } else {
                data = { email: nombre, password };
                url = "/usuario/login";
            }

            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                const resData = await response.json();
                console.log("Progreso recibido:", resData.progreso);
                this.clearInputs();

                if (this.mainButton) this.mainButton.destroy();
                if (this.toggleButton) this.toggleButton.destroy();
                // NO destruimos messageText aquí porque lo usamos para mostrar mensajes

                console.log("Usuario:", resData.usuario);
                console.log("Progreso:", resData.progreso);
                this.registry.set("usuario", resData.usuario);
                this.registry.set("progreso", resData.progreso);

                if (!this.showingRegister) {
                    if (resData.progreso != null) {
                         this.scene.start("menuInicio");
                  
                console.log("Usuario login:", resData.usuario);
                console.log("Progreso login:", resData.progreso);
                    } else {
                        this.scene.start("menuInicio");
                        console.log("Usuario login null:", resData.usuario);
                        console.log("Progreso login null:", resData.progreso);
                    }

                } else {
                    // Mostrar mensaje y volver a modo login
                    this.showMessage("Registro exitoso. Ahora puedes iniciar sesión.", "#00aa00");
                    // después de 1.5s volvemos a modo login reiniciando la escena
                    setTimeout(() => {
                        this.showingRegister = false; // pasamos a modo login
                        this.scene.restart(); // reinicia la escena actual para mostrar login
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
        if (!this.messageText || !this.messageText.scene) {
            // crear uno temporal si por alguna razon fue destruido
            const width = this.sys.game.config.width;
            const height = this.sys.game.config.height;
            this.messageText = this.add.text(width / 2, height / 2 + 180, text, { fontSize: "16px", color }).setOrigin(0.5);
        } else {
            this.messageText.setText(text).setColor(color);
        }
    }

    clearInputs() {
        try {
            if (this.usernameInput) { document.body.removeChild(this.usernameInput); this.usernameInput = null; }
            if (this.emailInput) { document.body.removeChild(this.emailInput); this.emailInput = null; }
            if (this.passwordInput) { document.body.removeChild(this.passwordInput); this.passwordInput = null; }
        } catch (e) {
            // en caso de que ya hayan sido removidos
            this.usernameInput = null;
            this.emailInput = null;
            this.passwordInput = null;
        }
    }

    shutdown() {
        this.clearInputs();
    }
}
