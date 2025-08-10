const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Reserva = require('./reserva');

const Participantes = sequelize.define('Participantes', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nacionalidade: {
    type: DataTypes.STRING,
    allowNull: false
  },
  idade: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  reservaId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'reservas', // <- nome da tabela correta
      key: 'id'
    }
  }
}, {
  tableName: 'participantes',
  timestamps: true
});


module.exports = Participantes;
