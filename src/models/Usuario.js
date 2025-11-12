const pool = require("../config/bd");
const bcrypt = require("bcryptjs");

const Usuario = {
  async crear(nombre, email, password) {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
      [nombre, email, hash]
    );
    return result.insertId;
  },

  async buscarPorEmail(email) {
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    return rows[0];
  },

  async verificarPassword(email, password) {
    const usuario = await this.buscarPorEmail(email);
    if (!usuario) return null;
    const ok = await bcrypt.compare(password, usuario.password);
    return ok ? usuario : null;
  },

  async buscarPorId(id) {
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    return rows[0];
  },
};

module.exports = Usuario;
