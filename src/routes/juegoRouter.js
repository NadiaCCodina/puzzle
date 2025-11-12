const express = require("express");
const router = express.Router();
const JuegoController = require("../controllers/juegoController");

// Ver juego
router.get("/", JuegoController.verJuego);

// Guardar progreso
router.post("/guardarProgreso", JuegoController.guardarProgreso);

module.exports = router;
