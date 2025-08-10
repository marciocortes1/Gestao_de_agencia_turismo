// Importa o objeto DataTypes do Sequelize, que contem os tipos de dados 
// para definir as colunas do modelo (STRING, INTEGER, BOOLEAN, DATE, etc.)
const {DataTypes} = require('sequelize')
const bcrypt = require('bcryptjs');

// Importa a instancia configurada do Sequelize que faz a conexao com o banco de dados
// O arquivo '../config/database' deve exportar uma instancia do Sequelize
// ja configurada com as credenciais do banco (usuario, senha, host, dialect, etc.)
const sequelize = require('../config/database')

const Usuario = sequelize.define ('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    senha: {
        type: DataTypes.STRING,
        allowNull: false
    },
    telefone: {
        type: DataTypes.STRING,
        allowNull: true
    }
},
{
    tableName: 'usuarios',
    timestamps: true // cria campos createdAt e updatedAt automaticamente

});

Usuario.beforeCreate(async (usuario, options) => {
  if (usuario.senha) {
    const saltRounds = 10;
    const hash = await bcrypt.hash(usuario.senha, saltRounds);
    usuario.senha = hash;
  }
});

// Opcional: para garantir que ao atualizar a senha ela também seja criptografada
Usuario.beforeUpdate(async (usuario, options) => {
  if (usuario.changed('senha')) {
    const saltRounds = 10;
    const hash = await bcrypt.hash(usuario.senha, saltRounds);
    usuario.senha = hash;
  }
});


module.exports = Usuario;
