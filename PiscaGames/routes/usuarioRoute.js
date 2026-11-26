const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/UsuarioController");
const autenticar = require("../src/middlewares/authMiddleware");

router.post("/usuarios", usuarioController.criarUsuario);
router.post("/login", usuarioController.loginUsuario);

router.get("/usuarios", autenticar, usuarioController.consultarUsuarios);

module.exports = router;