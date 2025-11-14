const Usuario = require("../models/Usuario");
const Progreso= require("../models/Progreso")
exports.registrar = async (req, res) => {
  const { nombre, email, password } = req.body;
  try {
    const existe = await Usuario.buscarPorEmail(email);
    if (existe) return res.status(400).send("Ya existe un usuario con ese email");

    const id = await Usuario.crear(nombre, email, password);
    req.session.usuario = { id, nombre, email };
    res.redirect("/juego"); // o donde quieras redirigir después del registro
  } catch (err) {
    console.error("Error al registrar usuario:", err.message);
    console.error(err.stack);
    res.status(500).send("Error al registrar usuario: " + err.message);
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const usuario = await Usuario.verificarPassword(email, password);
    if (!usuario) return res.status(401).send("Credenciales inválidas");

    req.session.usuario = { id: usuario.id, nombre: usuario.nombre, email: usuario.email };

    // Traer progreso del usuario
    const progreso = (await Progreso.obtenerPorUsuario(usuario.id)) || null;

    // Enviar JSON para que Phaser lo lea
    res.json({ usuario: req.session.usuario, progreso });
  } catch (err) {
    console.error("Error al iniciar sesión:", err);
    res.status(500).send("Error al iniciar sesión");
  }
};
exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error("Error al cerrar sesión:", err);
      return res.status(500).json({ error: "Error al cerrar sesión" });
    }

    res.clearCookie("connect.sid");
    return res.json({ ok: true });
  });
};
