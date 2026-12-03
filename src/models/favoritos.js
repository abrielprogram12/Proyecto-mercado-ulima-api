import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Favorito = sequelize.define(
  'favorito',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    usuarioId: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    avisoId: {
      type: DataTypes.STRING(60),
      allowNull: false
    }
  },
  {
    tableName: 'favoritos',
    timestamps: false,
    indexes: [
      {
        unique: true,
        fields: ['usuarioId', 'avisoId']
      }
    ]
  }
);

export default Favorito;
