const Progreso = require("../models/Progreso");

const JuegoController = {
   async verJuego(req, res) {
    try {
      if (!req.session.usuario) {
        return res.redirect("/");
      }

      // Consultar progreso si querés
      const progreso = (await Progreso.obtenerPorUsuario(req.session.usuario.id)) || { nivelActual: 1 };
      console.log("Progreso del usuario:", progreso);

      // Enviar el HTML del juego
      res.json({ ok: true, progreso, usuario: req.session.usuario });
    } catch (err) {
      console.error("Error al cargar el juego:", err);
      res.status(500).send("Error al cargar el juego");
    }
  },



  async guardarProgreso(req, res) {
    try {
      const { nivel, mundo } = req.body;
      const usuarioId = req.session.usuario?.id;
      if (!usuarioId) return res.status(401).send("No autenticado");

      await Progreso.guardarProgreso(usuarioId, nivel, mundo);
      res.send({ ok: true });
    } catch (err) {
      console.error("Error guardando progreso:", err);
      res.status(500).send("Error guardando progreso");
    }
  },
};

module.exports = JuegoController;
