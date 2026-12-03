import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Aviso = sequelize.define(
  'aviso',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      defaultValue: ''
    },
    categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    vendedorId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    curso: {
      type: DataTypes.STRING(120),
      defaultValue: ''
    },
    condicion: {
      type: DataTypes.STRING(80),
      defaultValue: 'Muy buen estado'
    },
    precio: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    aceptaOfertas: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    montoMinimo: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    estado: {
      type: DataTypes.STRING(40),
      defaultValue: 'Publicado'
    },
    fechaPublicacion: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    fechaVenta: {
      type: DataTypes.STRING(40),
      allowNull: true
    }
  },
  {
    tableName: 'avisos',
    timestamps: false
  }
);

export default Aviso;
