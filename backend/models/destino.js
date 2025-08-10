const DataTypes = require('sequelize')
const sequelize = require('../config/database')

const Destino = sequelize.define('Destino',{
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    imagem: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    localizacao: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
{
    tableName: 'destinos',
    timestamps: true
});
module.exports = Destino;
