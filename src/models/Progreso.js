const pool = require("../config/bd");

const Progreso = {
  async obtenerPorUsuario(idUsuario) {
    const [rows] = await pool.query(
     "SELECT * FROM progreso WHERE idUsuario = ? ORDER BY id DESC LIMIT 1",
      [idUsuario]
    );
    return rows[0];
  },

  async guardarProgreso(idUsuario, nivelActual) {
    const [result] = await pool.query(
      "INSERT INTO progreso (idUsuario, nivelActual) VALUES (?, ?) ON DUPLICATE KEY UPDATE nivelActual = ?",
      [idUsuario, nivelActual, nivelActual]
    );
    return result;
  },
};

module.exports = Progreso;
