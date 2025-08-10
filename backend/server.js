const express = require('express');
const cors = require('cors');
require('dotenv').config()
const sequelize = require('./config/database') //inicializamos este codigo para usar o app.listen onde vamos criar tabelas automaticamente
const usuarioRoutes = require('./routes/usuarios')
const destinoRoutes = require('./routes/destinos')
const atividadeRoutes = require('./routes/atividade')
const reservaRoutes = require('./routes/reserva')
const authRoutes = require('./routes/auth')

const app = express(); // Cria o app Express
app.use(cors())
app.use(express.json()) // Middleware para entender JSON
app.use('/usuarios',usuarioRoutes)
app.use('/destinos',destinoRoutes)
app.use('/atividades',atividadeRoutes)
app.use('/reservas',reservaRoutes)
app.use('/api',authRoutes)

const PORT = process.env.PORT || 3001;

// Inicia o servidor na porta especificada
app.listen(PORT, async() =>{
    try {
        // Sincroniza os modelos do Sequelize com o banco de dados
        // Atualiza conforme definição dos modelos
        await sequelize.sync();
        console.log('Banco sincronizado!');
        console.log(`Servidor rodando na porta ${PORT}`)
    } catch (error) {
        console.error("Erro ao conectar ao banco de dados", error);
    }
    
})