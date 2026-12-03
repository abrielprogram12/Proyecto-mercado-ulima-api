import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Usuario = sequelize.define(
  'usuario',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    nombres: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    apellidos: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    correo: {
      type: DataTypes.STRING(180),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(180),
      allowNull: false
    },
    carrera: {
      type: DataTypes.STRING(120),
      defaultValue: 'Ing. de Sistemas'
    },
    ciclo: {
      type: DataTypes.STRING(60),
      defaultValue: 'Quinto'
    },
    telefono: {
      type: DataTypes.STRING(50),
      defaultValue: ''
    },
    puntoEncuentroPreferido: {
      type: DataTypes.STRING(120),
      defaultValue: 'Biblioteca'
    },
    rol: {
      type: DataTypes.STRING(30),
      defaultValue: 'usuario'
    },
    estadoCuenta: {
      type: DataTypes.STRING(50),
      defaultValue: 'Activa'
    },
    motivoBloqueo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    reputacion: {
      type: DataTypes.DOUBLE,
      defaultValue: 5.0
    },
    totalCalificaciones: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    acuerdosCerrados: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    avisosPublicadosCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    entregasConfirmadasPct: {
      type: DataTypes.INTEGER,
      defaultValue: 100
    },
    tiempoRespuesta: {
      type: DataTypes.STRING(40),
      defaultValue: '1 d'
    },
    fechaRegistro: {
      type: DataTypes.STRING(30),
      defaultValue: ''
    },
    antiguedadTexto: {
      type: DataTypes.STRING(160),
      defaultValue: ''
    },
    reportesAcumulados: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    verificado: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    fotoPerfil: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    favoritos: {
      type: DataTypes.JSONB,
      defaultValue: []
    }
  },
  {
    tableName: 'usuarios',
    timestamps: false
  }
);

export default Usuario;
