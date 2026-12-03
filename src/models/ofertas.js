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
    avisoTitulo: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    precioPedido: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    montoMinimo: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    vendedorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    vendedorNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    vendedorReputacion: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    compradorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    compradorNombre: {
      type: DataTypes.STRING(180),
      defaultValue: ''
    },
    compradorCarrera: {
      type: DataTypes.STRING(120),
      defaultValue: ''
    },
    compradorCiclo: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    compradorReputacion: {
      type: DataTypes.DOUBLE,
      defaultValue: 5.0
    },
    compradorAcuerdos: {
      type: DataTypes.INTEGER,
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
    acuerdoId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    fecha: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    fechaVencimiento: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    esMejorOferta: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    movimientos: {
      type: DataTypes.JSONB,
      defaultValue: []
    }
  },
  {
    tableName: 'ofertas',
    timestamps: false
  }
);

export default Oferta;
