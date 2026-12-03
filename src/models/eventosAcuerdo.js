import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const EventoAcuerdo = sequelize.define(
  'eventoAcuerdo',
  {
    id: {
      type: DataTypes.STRING(80),
      primaryKey: true
    },
    acuerdoId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    detalle: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    color: {
      type: DataTypes.STRING(30),
      defaultValue: 'green'
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  },
  {
    tableName: 'eventos_acuerdo',
    timestamps: false
  }
);

export default EventoAcuerdo;
