const express = require('express');
const router = express.Router();
const cidadeController = require('../controllers/cidadeController');

router.get('/estados/:uf/cidades', cidadeController.listarCidadesPorEstado);

router.get('/cidades/:nome', cidadeController.consultarCidadePorNome);

module.exports = router;