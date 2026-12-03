import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Reporte = sequelize.define(
  'reporte',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    tipo: {
      type: DataTypes.STRING(40),
      defaultValue: 'Aviso'
    },
    elementoId: {
      type: DataTypes.STRING(60),
      defaultValue: ''
    },
    elementoTitulo: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    elementoSubtitulo: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    elementoPrecio: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    elementoCategoria: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    usuarioReportadoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    usuarioReportadoNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    usuarioReportadoReputacion: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    usuarioReportadoReportes: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    usuarioReportadoAcuerdos: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    motivo: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    descripcion: {
      type: DataTypes.TEXT,
      defaultValue: ''
    },
    reportanteId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    reportanteNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    reportanteNombreCompleto: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    reportanteCarrera: {
      type: DataTypes.STRING(120),
      defaultValue: ''
    },
    reportanteReputacion: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    fecha: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    hora: {
      type: DataTypes.STRING(20),
      defaultValue: ''
    },
    estado: {
      type: DataTypes.STRING(40),
      defaultValue: 'Nuevo'
    },
    notaBitacora: {
      type: DataTypes.TEXT,
      defaultValue: ''
    }
  },
  {
    tableName: 'reportes',
    timestamps: false
  }
);

export default Reporte;
