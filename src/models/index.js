import sequelize from '../config/database.js';
import Usuario from './usuarios.js';
import Aviso from './avisos.js';
import Oferta from './ofertas.js';
import Acuerdo from './acuerdos.js';
import Calificacion from './calificaciones.js';
import Reporte from './reportes.js';

Usuario.hasMany(Aviso, {
  as: 'avisosPublicados',
  foreignKey: 'vendedorId',
  onDelete: 'CASCADE'
});
Aviso.belongsTo(Usuario, {
  as: 'vendedor',
  foreignKey: 'vendedorId'
});

Aviso.hasMany(Oferta, {
  as: 'ofertas',
  foreignKey: 'avisoId',
  onDelete: 'CASCADE'
});
Oferta.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId'
});

Usuario.hasMany(Oferta, {
  as: 'ofertasRecibidas',
  foreignKey: 'vendedorId'
});
Oferta.belongsTo(Usuario, {
  as: 'vendedor',
  foreignKey: 'vendedorId'
});

Usuario.hasMany(Oferta, {
  as: 'ofertasEnviadas',
  foreignKey: 'compradorId'
});
Oferta.belongsTo(Usuario, {
  as: 'comprador',
  foreignKey: 'compradorId'
});

Acuerdo.hasOne(Oferta, {
  as: 'ofertaOrigen',
  foreignKey: 'acuerdoId',
  onDelete: 'SET NULL'
});
Oferta.belongsTo(Acuerdo, {
  as: 'acuerdo',
  foreignKey: 'acuerdoId',
  onDelete: 'SET NULL'
});

Aviso.hasMany(Acuerdo, {
  as: 'acuerdos',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
});
Acuerdo.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
});

Usuario.hasMany(Acuerdo, {
  as: 'acuerdosComoVendedor',
  foreignKey: 'vendedorId'
});
Acuerdo.belongsTo(Usuario, {
  as: 'vendedor',
  foreignKey: 'vendedorId'
});

Usuario.hasMany(Acuerdo, {
  as: 'acuerdosComoComprador',
  foreignKey: 'compradorId'
});
Acuerdo.belongsTo(Usuario, {
  as: 'comprador',
  foreignKey: 'compradorId'
});

Usuario.hasMany(Calificacion, {
  as: 'calificacionesEmitidas',
  foreignKey: 'emisorId'
});
Calificacion.belongsTo(Usuario, {
  as: 'emisor',
  foreignKey: 'emisorId'
});

Usuario.hasMany(Calificacion, {
  as: 'calificacionesRecibidas',
  foreignKey: 'receptorId'
});
Calificacion.belongsTo(Usuario, {
  as: 'receptor',
  foreignKey: 'receptorId'
});

Acuerdo.hasMany(Calificacion, {
  as: 'calificaciones',
  foreignKey: 'acuerdoId',
  constraints: false
});
Calificacion.belongsTo(Acuerdo, {
  as: 'acuerdo',
  foreignKey: 'acuerdoId',
  constraints: false
});

Usuario.hasMany(Reporte, {
  as: 'reportesRecibidos',
  foreignKey: 'usuarioReportadoId',
  onDelete: 'SET NULL'
});
Reporte.belongsTo(Usuario, {
  as: 'usuarioReportado',
  foreignKey: 'usuarioReportadoId',
  onDelete: 'SET NULL'
});

Usuario.hasMany(Reporte, {
  as: 'reportesEnviados',
  foreignKey: 'reportanteId',
  onDelete: 'SET NULL'
});
Reporte.belongsTo(Usuario, {
  as: 'reportante',
  foreignKey: 'reportanteId',
  onDelete: 'SET NULL'
});

export {
  sequelize,
  Usuario,
  Aviso,
  Oferta,
  Acuerdo,
  Calificacion,
  Reporte
};
