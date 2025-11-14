const Progreso = require('../models/Progreso');

const ProgresoController = {
  async guardarProgreso(req, res) {
    try {
      const { nivel } = req.body;
      const idUsuario = req.session.usuario?.id;
      const { mundo } = req.body;

      if (!idUsuario) {
        return res.status(401).json({ error: 'No autenticado' });
      }

      await Progreso.guardar(idUsuario, nivel, mundo);
      res.json({ ok: true, mensaje: 'Progreso guardado correctamente' });
    } catch (error) {
      console.error('Error guardando progreso:', error);
      res.status(500).json({ error: 'Error al guardar el progreso' });
    }
  },

  async obtenerProgreso(req, res) {
    try {
      if (!req.session.usuario) {
        return res.status(401).json({ error: "No autorizado" });
      }

      const progreso = await Progreso.obtenerPorUsuario(req.session.usuario.id);
      res.json({
        usuario: req.session.usuario,
        progreso: progreso || { nivelActual: 1 },
      });
    } catch (err) {
      console.error("Error al obtener progreso:", err);
      res.status(500).json({ error: "Error al obtener progreso" });
    }
  }
};

module.exports = ProgresoController;
