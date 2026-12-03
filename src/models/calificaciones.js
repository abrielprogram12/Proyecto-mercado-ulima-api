import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Calificacion = sequelize.define(
  'calificacion',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    acuerdoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    avisoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    emisorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    receptorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    rolEmisor: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    rolReceptorEnAcuerdo: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    puntaje: {
      type: DataTypes.INTEGER,
      defaultValue: 5
    },
    aspectosTexto: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    comentario: {
      type: DataTypes.TEXT,
      defaultValue: ''
    },
    fecha: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    editableHasta: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    dentroDePlazo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  },
  {
    tableName: 'calificaciones',
    timestamps: false
  }
);

export default Calificacion;
