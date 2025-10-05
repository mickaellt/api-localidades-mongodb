const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cidadeRoutes = require('./routes/cidadeRoutes');

dotenv.config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB conectado com sucesso.'))
.catch(err => console.error('Erro ao conectar ao MongoDB:', err));

app.use('/api', cidadeRoutes); 

module.exports = app;