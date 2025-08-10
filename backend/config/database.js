// Importa o construtor Sequelize da biblioteca
const { Sequelize } = require('sequelize');

// Carrega as variáveis de ambiente do arquivo .env (como o caminho do banco)
require('dotenv').config();

// Cria uma nova instância do Sequelize com as configurações para SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite', // Informa que o banco usado será o SQLite
    storage: process.env.DB_STORAGE, // Usa o caminho do arquivo definido na variável DB_STORAGE (ex: './turismo.db')
    logging: false // Desativa os logs de SQL no terminal (deixa o terminal mais limpo)
});

// Exporta a conexão para ser usada nos modelos e no restante do projeto
module.exports = sequelize;
