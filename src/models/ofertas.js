import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Oferta = sequelize.define(
  'oferta',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    avisoId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    compradorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    acuerdoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    monto: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    montoContraoferta: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    mensaje: {
      type: DataTypes.TEXT,
      defaultValue: ''
    },
    estado: {
      type: DataTypes.STRING(40),
      defaultValue: 'Enviada'
    },
    fecha: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    fechaVencimiento: {
      type: DataTypes.STRING(40),
      allowNull: true
    }
  },
  {
    tableName: 'ofertas',
    timestamps: false
  }
);

export default Oferta;
