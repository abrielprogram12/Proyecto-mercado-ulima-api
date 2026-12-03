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
    avisoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    elementoCodigo: {
      type: DataTypes.STRING(60),
      defaultValue: ''
    },
    elementoReferencia: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    elementoDetalle: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    elementoPrecioRef: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    usuarioReportadoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    reportanteId: {
      type: DataTypes.STRING(60),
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
