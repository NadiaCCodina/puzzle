const express = require("express");
const path = require("path");
const session = require("express-session");

const app = express();

// Configuración general
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configurar sesión
app.use(session({
  secret: "claveSecretaSegura", // cámbiala por algo más fuerte
  resave: false,
  saveUninitialized: false
}));

// Archivos estáticos (Phaser, CSS, imágenes, etc.)
app.use(express.static(path.join(__dirname, "public")));

// Rutas
const usuarioRouter = require("./src/routes/usuarioRouter");
const juegoRouter = require("./src/routes/juegoRouter");
const progresoRouter = require("./src/routes/progresoRouter");
app.use("/usuario", usuarioRouter);
app.use("/juego", juegoRouter);
app.use("/progreso", progresoRouter);

// Redirección base
app.get("/", (req, res) => {
  if (req.session.usuario) {
    res.redirect("/juego");
  } else {
      res.sendFile(path.join(__dirname, "public", "index.html"));
  }
});

// Servidor
app.listen(3020, () => {
  console.log("Servidor corriendo en http://localhost:3020");
});
