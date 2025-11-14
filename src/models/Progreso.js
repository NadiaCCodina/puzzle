const pool = require("../config/bd");

const Progreso = {
  async obtenerPorUsuario(idUsuario) {
    const [rows] = await pool.query(
     "SELECT * FROM progreso WHERE idUsuario = ? ORDER BY mundo DESC, nivelActual DESC LIMIT 1;",
      [idUsuario]
    );
    return rows[0];
  },

  async guardarProgreso(idUsuario, nivelActual, mundo) {
    const [result] = await pool.query(
      "INSERT INTO progreso (idUsuario, nivelActual, mundo) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE nivelActual = VALUES(nivelActual),mundo = VALUES(mundo)",
      [idUsuario, nivelActual, mundo]
    );
    return result;
  },
};

module.exports = Progreso;
