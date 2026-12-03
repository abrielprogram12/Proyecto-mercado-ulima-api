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
    avisoTitulo: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    emisorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    emisorNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    emisorCarrera: {
      type: DataTypes.STRING(120),
      defaultValue: ''
    },
    rolEmisor: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    rolReceptorEnAcuerdo: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    receptorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    receptorNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    receptorCarrera: {
      type: DataTypes.STRING(120),
      defaultValue: ''
    },
    puntaje: {
      type: DataTypes.INTEGER,
      defaultValue: 5
    },
    aspectos: {
      type: DataTypes.JSONB,
      defaultValue: []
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
