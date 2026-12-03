import {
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
} from '../models/relaciones.js';
import usuariosSeed from './usuarios.seed.js';
import avisosSeed from './avisos.seed.js';
import ofertasSeed from './ofertas.seed.js';
import acuerdosSeed from './acuerdos.seed.js';
import calificacionesSeed from './calificaciones.seed.js';
import reportesSeed from './reportes.seed.js';

const CATEGORIAS_OFICIALES = [
  'Libros de texto',
  'Calculadoras',
  'Instrumentos de dibujo',
  'Apuntes y guías',
  'Laptops y accesorios',
  'Uniformes y mandiles',
  'Material de laboratorio'
];

export async function poblarDatosIniciales() {
  const categoriasCreadas = await Categoria.bulkCreate(
    CATEGORIAS_OFICIALES.map((nombre) => ({ nombre }))
  );
  const mapaCategorias = new Map(
    categoriasCreadas.map((c) => [c.nombre, c.id])
  );

  await Usuario.bulkCreate(
    usuariosSeed.map((u) => ({
      id: u.id,
      nombres: u.nombres,
      apellidos: u.apellidos,
      correo: u.correo,
      password: u.password,
      carrera: u.carrera,
      ciclo: u.ciclo,
      telefono: u.telefono,
      puntoEncuentroPreferido: u.puntoEncuentroPreferido,
      rol: u.rol,
      estadoCuenta: u.estadoCuenta,
      motivoBloqueo: u.motivoBloqueo ?? null,
      reputacion: u.reputacion,
      totalCalificaciones: u.totalCalificaciones,
      acuerdosCerrados: u.acuerdosCerrados,
      entregasConfirmadasPct: u.entregasConfirmadasPct,
      tiempoRespuesta: u.tiempoRespuesta,
      fechaRegistro: u.fechaRegistro,
      antiguedadTexto: u.antiguedadTexto,
      verificado: u.verificado,
      fotoPerfil: u.fotoPerfil ?? null
    }))
  );

  const avisosFilas = [];
  const fotosFilas = [];
  const mapaAvisoPorTitulo = new Map();
  const idsAvisos = new Set();

  for (const a of avisosSeed) {
    idsAvisos.add(a.id);
    mapaAvisoPorTitulo.set(a.titulo, a.id);
    const categoriaId =
      mapaCategorias.get(a.categoria) || categoriasCreadas[0].id;

    avisosFilas.push({
      id: a.id,
      titulo: a.titulo,
      descripcion: a.descripcion,
      categoriaId,
      vendedorId: a.vendedorId,
      curso: a.curso || '',
      condicion: a.condicion,
      precio: a.precio,
      aceptaOfertas: a.aceptaOfertas,
      montoMinimo: a.montoMinimo,
      estado: a.estado,
      fechaPublicacion: a.fechaPublicacion,
      fechaVenta: a.fechaVenta ?? null
    });

    if (Array.isArray(a.fotos)) {
      a.fotos.forEach((f, idx) => {
        fotosFilas.push({
          id: `${a.id}-${f.id || idx + 1}`,
          avisoId: a.id,
          etiqueta: f.etiqueta || '',
          url: f.url ?? null,
          nombre: f.nombre ?? null,
          principal: Boolean(f.principal ?? idx === 0),
          orden: idx
        });
      });
    }
  }

  await Aviso.bulkCreate(avisosFilas);
  await FotoAviso.bulkCreate(fotosFilas);

  await Favorito.bulkCreate([
    { usuarioId: 'u-1', avisoId: 'av-108' },
    { usuarioId: 'u-1', avisoId: 'av-109' },
    { usuarioId: 'u-2', avisoId: 'av-101' }
  ]);

  const acuerdosFilas = [];
  const eventosFilas = [];

  for (const ac of acuerdosSeed) {
    acuerdosFilas.push({
      id: ac.id,
      ofertaId: ac.ofertaId ?? null,
      avisoId: idsAvisos.has(ac.avisoId) ? ac.avisoId : null,
      vendedorId: ac.vendedorId,
      compradorId: ac.compradorId,
      montoAcordado: ac.montoAcordado,
      estado: ac.estado,
      motivoCancelacion: ac.motivoCancelacion ?? null,
      puntoEncuentro: ac.puntoEncuentro ?? null,
      fechaEncuentro: ac.fechaEncuentro ?? null,
      franjaHoraria: ac.franjaHoraria ?? null,
      mensajePropuesta: ac.mensajePropuesta ?? null,
      propuestaPor: ac.propuestaPor ?? null,
      codigoEntrega: ac.codigoEntrega ?? null,
      confirmadoVendedor: Boolean(ac.confirmadoVendedor),
      confirmadoComprador: Boolean(ac.confirmadoComprador),
      fechaConfirmacionVendedor: ac.fechaConfirmacionVendedor ?? null,
      fechaConfirmacionComprador: ac.fechaConfirmacionComprador ?? null,
      pendienteCalificar: Boolean(ac.pendienteCalificar),
      otrasOfertasRechazadas: ac.otrasOfertasRechazadas ?? null,
      fechaGeneracion: ac.fechaGeneracion
    });

    if (Array.isArray(ac.trazabilidad)) {
      ac.trazabilidad.forEach((ev, idx) => {
        eventosFilas.push({
          id: `${ac.id}-${ev.id || idx + 1}`,
          acuerdoId: ac.id,
          titulo: ev.titulo,
          detalle: ev.detalle || '',
          color: ev.color || 'green',
          orden: idx
        });
      });
    }
  }

  await Acuerdo.bulkCreate(acuerdosFilas);
  await EventoAcuerdo.bulkCreate(eventosFilas);

  const ofertasFilas = [];
  const movimientosFilas = [];

  for (const ofItem of ofertasSeed) {
    ofertasFilas.push({
      id: ofItem.id,
      avisoId: ofItem.avisoId,
      compradorId: ofItem.compradorId,
      acuerdoId: ofItem.acuerdoId ?? null,
      monto: ofItem.monto,
      montoContraoferta: ofItem.montoContraoferta ?? null,
      mensaje: ofItem.mensaje || '',
      estado: ofItem.estado,
      fecha: ofItem.fecha,
      fechaVencimiento: ofItem.fechaVencimiento ?? null
    });

    if (Array.isArray(ofItem.movimientos)) {
      ofItem.movimientos.forEach((m, idx) => {
        movimientosFilas.push({
          id: `${ofItem.id}-${m.id || idx + 1}`,
          ofertaId: ofItem.id,
          autorId: m.autorId ?? null,
          rolAutor: m.rolAutor || 'comprador',
          tipo: m.tipo || 'Oferta enviada',
          monto: m.monto,
          notaMonto: m.notaMonto ?? null,
          mensaje: m.mensaje || '',
          fechaHora: m.fechaHora || ofItem.fecha,
          orden: idx
        });
      });
    }
  }

  await Oferta.bulkCreate(ofertasFilas);
  await MovimientoOferta.bulkCreate(movimientosFilas);

  await Calificacion.bulkCreate(
    calificacionesSeed.map((c) => ({
      id: c.id,
      acuerdoId: c.acuerdoId ?? null,
      avisoId:
        c.avisoId || mapaAvisoPorTitulo.get(c.avisoTitulo) || null,
      emisorId: c.emisorId,
      receptorId: c.receptorId,
      rolEmisor: c.rolEmisor ?? null,
      rolReceptorEnAcuerdo: c.rolReceptorEnAcuerdo ?? null,
      puntaje: c.puntaje,
      aspectosTexto: Array.isArray(c.aspectos)
        ? c.aspectos.join(' | ')
        : '',
      comentario: c.comentario || '',
      fecha: c.fecha,
      editableHasta: c.editableHasta ?? null,
      dentroDePlazo: Boolean(c.dentroDePlazo)
    }))
  );

  await Reporte.bulkCreate(
    reportesSeed.map((r) => ({
      id: r.id,
      tipo: r.tipo,
      avisoId:
        r.tipo === 'Aviso' && idsAvisos.has(r.elementoId)
          ? r.elementoId
          : null,
      elementoCodigo: r.elementoId || '',
      elementoReferencia: r.elementoTitulo || '',
      elementoDetalle: r.elementoCategoria || r.elementoSubtitulo || null,
      elementoPrecioRef: r.elementoPrecio ?? null,
      usuarioReportadoId: r.usuarioReportadoId || null,
      reportanteId: r.reportanteId || null,
      motivo: r.motivo || '',
      descripcion: r.descripcion || '',
      fecha: r.fecha,
      hora: r.hora,
      estado: r.estado,
      notaBitacora: r.notaBitacora || ''
    }))
  );
}

let promesaInicializacion = null;

export async function inicializarBaseDatos() {
  if (!promesaInicializacion) {
    promesaInicializacion = (async () => {
      await sequelize.authenticate();
      await sequelize.sync();

      const totalUsuarios = await Usuario.count();
      if (totalUsuarios === 0) {
        await poblarDatosIniciales();
        console.log('Base de datos 3FN inicializada en PostgreSQL.');
      }
    })().catch((error) => {
      promesaInicializacion = null;
      throw error;
    });
  }

  return promesaInicializacion;
}

export default inicializarBaseDatos;

if (process.argv[1] && process.argv[1].includes('migrate.js')) {
  sequelize.authenticate()
    .then(() => sequelize.sync({ force: true }))
    .then(() => poblarDatosIniciales())
    .then(() => {
      console.log('Migración completada exitosamente');
      return sequelize.close();
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
