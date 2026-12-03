import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Acuerdo = sequelize.define(
  'acuerdo',
  {
    id: {
      type: DataTypes.STRING(60),
      primaryKey: true
    },
    ofertaId: {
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
    avisoSubtitulo: {
      type: DataTypes.STRING(255),
      defaultValue: ''
    },
    precioPedido: {
      type: DataTypes.DOUBLE,
      defaultValue: 0
    },
    montoAcordado: {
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
    vendedorTelefono: {
      type: DataTypes.STRING(50),
      defaultValue: ''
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
    compradorReputacion: {
      type: DataTypes.DOUBLE,
      defaultValue: 5.0
    },
    compradorTelefono: {
      type: DataTypes.STRING(50),
      defaultValue: ''
    },
    estado: {
      type: DataTypes.STRING(50),
      defaultValue: 'Esperando respuesta'
    },
    motivoCancelacion: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    puntoEncuentro: {
      type: DataTypes.STRING(120),
      allowNull: true
    },
    fechaEncuentro: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    franjaHoraria: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    mensajePropuesta: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    propuestaPor: {
      type: DataTypes.STRING(60),
      allowNull: true
    },
    codigoEntrega: {
      type: DataTypes.STRING(30),
      allowNull: true
    },
    confirmadoVendedor: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    confirmadoComprador: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    fechaConfirmacionVendedor: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    fechaConfirmacionComprador: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    pendienteCalificar: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    otrasOfertasRechazadas: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    fechaGeneracion: {
      type: DataTypes.STRING(40),
      defaultValue: ''
    },
    trazabilidad: {
      type: DataTypes.JSONB,
      defaultValue: []
    }
  },
  {
    tableName: 'acuerdos',
    timestamps: false
  }
);

export default Acuerdo;
