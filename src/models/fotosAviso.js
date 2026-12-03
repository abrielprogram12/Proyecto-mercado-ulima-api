import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const FotoAviso = sequelize.define(
  'fotoAviso',
  {
    id: {
      type: DataTypes.STRING(80),
      primaryKey: true
    },
    avisoId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    etiqueta: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    nombre: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    principal: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  },
  {
    tableName: 'fotos_aviso',
    timestamps: false
  }
);

export default FotoAviso;
