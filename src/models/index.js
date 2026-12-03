import sequelize from '../config/database.js';
import Categoria from './categorias.js';
import Usuario from './usuarios.js';
import Aviso from './avisos.js';
import FotoAviso from './fotosAviso.js';
import Favorito from './favoritos.js';
import Oferta from './ofertas.js';
import MovimientoOferta from './movimientosOferta.js';
import Acuerdo from './acuerdos.js';
import EventoAcuerdo from './eventosAcuerdo.js';
import Calificacion from './calificaciones.js';
import Reporte from './reportes.js';

Categoria.hasMany(Aviso, {
  as: 'avisos',
  foreignKey: 'categoriaId'
});
Aviso.belongsTo(Categoria, {
  as: 'categoriaInfo',
  foreignKey: 'categoriaId'
});

Usuario.hasMany(Aviso, {
  as: 'avisosPublicados',
  foreignKey: 'vendedorId',
  onDelete: 'CASCADE'
});
Aviso.belongsTo(Usuario, {
  as: 'vendedor',
  foreignKey: 'vendedorId'
});

Aviso.hasMany(FotoAviso, {
  as: 'fotosAviso',
  foreignKey: 'avisoId',
  onDelete: 'CASCADE'
});
FotoAviso.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId'
});

Usuario.belongsToMany(Aviso, {
  through: Favorito,
  as: 'avisosFavoritos',
  foreignKey: 'usuarioId',
  otherKey: 'avisoId'
});
Aviso.belongsToMany(Usuario, {
  through: Favorito,
  as: 'usuariosInteresados',
  foreignKey: 'avisoId',
  otherKey: 'usuarioId'
});
Usuario.hasMany(Favorito, {
  as: 'listaFavoritos',
  foreignKey: 'usuarioId',
  onDelete: 'CASCADE'
});
Favorito.belongsTo(Usuario, {
  as: 'usuario',
  foreignKey: 'usuarioId'
});
Aviso.hasMany(Favorito, {
  as: 'registrosFavorito',
  foreignKey: 'avisoId',
  onDelete: 'CASCADE'
});
Favorito.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId'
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
  as: 'ofertasEnviadas',
  foreignKey: 'compradorId'
});
Oferta.belongsTo(Usuario, {
  as: 'comprador',
  foreignKey: 'compradorId'
});

Oferta.hasMany(MovimientoOferta, {
  as: 'movimientosOferta',
  foreignKey: 'ofertaId',
  onDelete: 'CASCADE'
});
MovimientoOferta.belongsTo(Oferta, {
  as: 'oferta',
  foreignKey: 'ofertaId'
});
Usuario.hasMany(MovimientoOferta, {
  as: 'movimientosNegociacion',
  foreignKey: 'autorId',
  onDelete: 'SET NULL'
});
MovimientoOferta.belongsTo(Usuario, {
  as: 'autor',
  foreignKey: 'autorId',
  onDelete: 'SET NULL'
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

Acuerdo.hasMany(EventoAcuerdo, {
  as: 'eventosTrazabilidad',
  foreignKey: 'acuerdoId',
  onDelete: 'CASCADE'
});
EventoAcuerdo.belongsTo(Acuerdo, {
  as: 'acuerdo',
  foreignKey: 'acuerdoId'
});

Aviso.hasMany(Calificacion, {
  as: 'calificaciones',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
});
Calificacion.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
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

Aviso.hasMany(Reporte, {
  as: 'reportes',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
});
Reporte.belongsTo(Aviso, {
  as: 'aviso',
  foreignKey: 'avisoId',
  onDelete: 'SET NULL'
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
  Categoria,
  Usuario,
  Aviso,
  FotoAviso,
  Favorito,
  Oferta,
  MovimientoOferta,
  Acuerdo,
  EventoAcuerdo,
  Calificacion,
  Reporte
};
