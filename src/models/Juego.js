const pool = require("../config/bd");

const Progreso = {
  async obtenerPorUsuario(idUsuario) {
    const [rows] = await pool.query(
      "SELECT * FROM progreso WHERE idUsuario = ?",
      [idUsuario]
    );
    return rows[0];
  },

  async guardarProgreso(idUsuario, nivel, mundo) {
    await pool.query(
      `INSERT INTO progreso (idUsuario, nivelActual, mundo)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE nivelActual = VALUES(nivelActual)`,
      [idUsuario, nivel, mundo]
    );
  },
};

module.exports = Progreso;
