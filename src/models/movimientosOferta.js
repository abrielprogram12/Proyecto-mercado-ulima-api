import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const MovimientoOferta = sequelize.define(
  'movimientoOferta',
  {
    id: {
      type: DataTypes.STRING(80),
      primaryKey: true
    },
    ofertaId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    autorId: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    rolAutor: {
      type: DataTypes.STRING(30),
      defaultValue: 'comprador'
    },
    tipo: {
      type: DataTypes.STRING(60),
      defaultValue: 'Oferta enviada'
    },
    monto: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    notaMonto: {
      type: DataTypes.STRING(180),
      allowNull: true
    },
    mensaje: {
      type: DataTypes.TEXT,
      defaultValue: ''
    },
    fechaHora: {
      type: DataTypes.STRING(50),
      defaultValue: ''
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  },
  {
    tableName: 'movimientos_oferta',
    timestamps: false
  }
);

export default MovimientoOferta;
