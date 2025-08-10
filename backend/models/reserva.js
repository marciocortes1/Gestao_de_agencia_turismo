const sequelize = require('../config/database')
const {DataTypes} = require('sequelize')
const Atividade = require('./atividade')
const Participante = require('./participantes')

const Reserva = sequelize.define('Reserva',{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    data: {
        type: DataTypes.DATE,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('Confirmada','Pendente','Cancelada'),
        allowNull: false
    },
    numParticipantes: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    notas: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    atividadeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'atividade',
            key: 'id'
        }
    }
},
{
    tableName: 'reservas',
    timestamps: true
})

Reserva.belongsTo(Atividade,{
    foreignKey: 'atividadeId',
    onDelete: 'CASCADE'
})

Reserva.hasMany(Participante, { foreignKey: 'reservaId', as: 'participantes' });


module.exports = Reserva;