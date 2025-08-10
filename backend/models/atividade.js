const DataTypes = require('sequelize')
const sequelize = require('../config/database')
const Destino = require('./destino')

const Atividade = sequelize.define('Atividade',{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    dataInicio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    dataFim: {
        type: DataTypes.DATE,
        allowNull: false
    },
    destinoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'destinos',
            key: 'id'
        }
    }
},
{
    tableName: 'atividade',
    timestamps: true
})

Atividade.belongsTo(Destino, { //Esse metodo eh usado quando uma instancia de um modelo esta associada a exatamente uma instancia de outro modelo
    foreignKey: 'destinoId',
    onDelete: 'CASCADE' //Se um destino for deletado, todas as atividades relacionadas tambem serao deletadas automaticamente.
});

module.exports = Atividade