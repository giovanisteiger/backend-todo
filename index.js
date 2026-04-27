const express = require('express');
const app = express();

// 🔹 IMPORTANTE: carregar variáveis de ambiente
require('dotenv').config();

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader('Access-Control-Allow-Methods', 'HEAD, GET, POST, PATCH, DELETE');
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept"
    );
    next();
});

app.use(express.json());

const PORT = process.env.PORT || 3000;

const routes = require('./routes/routes');
app.use('/api', routes);

// 🔹 Conexão com MongoDB (corrigido)
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URL);

const db = mongoose.connection;

db.on('error', (error) => {
    console.log(error);
});

db.once('connected', () => {
    console.log('Database Connected');
});

// 🔹 Servidor
app.listen(PORT, () => {
    console.log(`Server Started at ${PORT}`);
});