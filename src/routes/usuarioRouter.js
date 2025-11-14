const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/usuarioController");

// formularios

// acciones
router.post("/registrar", UsuarioController.registrar);
router.post("/login", UsuarioController.login);
router.post("/logout", UsuarioController.logout);

module.exports = router;
