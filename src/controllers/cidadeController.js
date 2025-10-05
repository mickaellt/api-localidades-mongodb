const Cidade = require('../models/Cidade');

const cidadeController = {
    listarCidadesPorEstado: async (req, res) => {
        try {
            const { uf } = req.params;

            const cidades = await Cidade.find({
                'municipio.microrregiao.mesorregiao.UF.sigla': uf.toUpperCase()
            }).select('id nome municipio.nome -_id'); 

            if (cidades.length === 0) {
                return res.status(404).json({ message: 'Nenhuma cidade encontrada para esta UF ou a UF não existe.' });
            }

            const resultado = cidades.map(c => ({
                id: c.id,
                nome: c.nome, 
                municipio: c.municipio.nome
            }));

            res.status(200).json(resultado);
        } catch (error) {
            res.status(500).json({ message: 'Erro interno no servidor.', error: error.message });
        }
    },

    consultarCidadePorNome: async (req, res) => {
        try {
            const { nome } = req.params;

            const cidade = await Cidade.findOne({
                'nome': { $regex: `^${nome}$`, $options: 'i' }
            });

            if (!cidade) {
                return res.status(404).json({ message: 'Cidade não encontrada.' });
            }

            res.status(200).json(cidade);
        } catch (error) {
            res.status(500).json({ message: 'Erro interno no servidor.', error: error.message });
        }
    }
};

module.exports = cidadeController;