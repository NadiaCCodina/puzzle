// src/routes/progresoRouter.js
const express = require('express');
const router = express.Router();
const ProgresoController = require('../controllers/ProgresoController');
const JuegoController = require('../controllers/juegoController');

router.post("/guardarProgreso", JuegoController.guardarProgreso);
router.get("/", ProgresoController.obtenerProgreso);

module.exports = router;
