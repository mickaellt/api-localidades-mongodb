const mongoose = require('mongoose');


const cidadeSchema = new mongoose.Schema({
    id: Number,
    nome: String,
    municipio: {
        id: Number,
        nome: String,
        microrregiao: {
            mesorregiao: {
                UF: {
                    sigla: String,
                    nome: String,
                }
            }
        }
    }
}, { collection: 'distritos' }); 

const Cidade = mongoose.model('Cidade', cidadeSchema);

module.exports = Cidade;