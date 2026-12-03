import RepositoryBase from './RepositoryBase.js';
import {
  Acuerdo,
  EventoAcuerdo,
  Aviso,
  Categoria,
  Usuario,
  Oferta
} from '../models/relaciones.js';

const baseRepository = new RepositoryBase(Acuerdo);

function obtenerFechaHoy() {
  const ahora = new Date();
  const d = String(ahora.getDate()).padStart(2, '0');
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const y = ahora.getFullYear();
  return `${d}/${m}/${y}`;
}

const opcionesAsociacion = {
  include: [
    {
      model: Aviso,
      as: 'aviso',
      include: [
        {
          model: Categoria,
          as: 'categoriaInfo',
          attributes: ['id', 'nombre']
        }
      ]
    },
    {
      model: Usuario,
      as: 'vendedor',
      attributes: ['id', 'nombres', 'apellidos', 'telefono', 'reputacion']
    },
    {
      model: Usuario,
      as: 'comprador',
      attributes: [
        'id',
        'nombres',
        'apellidos',
        'carrera',
        'telefono',
        'reputacion'
      ]
    },
    {
      model: Oferta,
      as: 'ofertaOrigen',
      attributes: ['id', 'monto', 'estado']
    },
    {
      model: EventoAcuerdo,
      as: 'eventosTrazabilidad'
    }
  ]
};

function formatearAcuerdo(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const aviso = plano.aviso || null;
  const vendedor = plano.vendedor || null;
  const comprador = plano.comprador || null;
  const categoriaNombre = aviso?.categoriaInfo?.nombre || '';

  const avisoSubtitulo = aviso
    ? [categoriaNombre, aviso.curso, aviso.condicion].filter(Boolean).join(' · ')
    : '';

  const trazabilidad = [...(plano.eventosTrazabilidad || [])]
    .sort((a, b) => a.orden - b.orden)
    .map((ev) => ({
      id: ev.id,
      titulo: ev.titulo,
      detalle: ev.detalle,
      color: ev.color
    }));

  return {
    id: plano.id,
    ofertaId: plano.ofertaId,
    avisoId: plano.avisoId,
    avisoTitulo: aviso?.titulo || '',
    avisoSubtitulo,
    precioPedido: aviso?.precio ?? plano.montoAcordado,
    montoAcordado: plano.montoAcordado,
    vendedorId: plano.vendedorId,
    vendedorNombre: vendedor
      ? `${vendedor.nombres} ${vendedor.apellidos}`.trim()
      : '',
    vendedorTelefono: vendedor?.telefono || '',
    compradorId: plano.compradorId,
    compradorNombre: comprador
      ? `${comprador.nombres} ${comprador.apellidos}`.trim()
      : '',
    compradorCarrera: comprador?.carrera || '',
    compradorReputacion: comprador?.reputacion ?? 5.0,
    compradorTelefono: comprador?.telefono || '',
    estado: plano.estado,
    motivoCancelacion: plano.motivoCancelacion,
    puntoEncuentro: plano.puntoEncuentro,
    fechaEncuentro: plano.fechaEncuentro,
    franjaHoraria: plano.franjaHoraria,
    mensajePropuesta: plano.mensajePropuesta,
    propuestaPor: plano.propuestaPor,
    codigoEntrega: plano.codigoEntrega,
    confirmadoVendedor: plano.confirmadoVendedor,
    confirmadoComprador: plano.confirmadoComprador,
    fechaConfirmacionVendedor: plano.fechaConfirmacionVendedor,
    fechaConfirmacionComprador: plano.fechaConfirmacionComprador,
    pendienteCalificar: plano.pendienteCalificar,
    otrasOfertasRechazadas: plano.otrasOfertasRechazadas,
    fechaGeneracion: plano.fechaGeneracion,
    trazabilidad,
    aviso,
    vendedor,
    comprador
  };
}

async function sincronizarEventos(acuerdoId, trazabilidad) {
  await EventoAcuerdo.destroy({ where: { acuerdoId } });
  if (!Array.isArray(trazabilidad) || trazabilidad.length === 0) return;

  const filas = trazabilidad.map((ev, idx) => {
    const baseId = String(ev.id || `ev-${idx + 1}`);
    const idFinal = baseId.startsWith(`${acuerdoId}-`)
      ? baseId
      : `${acuerdoId}-${baseId}`;
    return {
      id: idFinal.slice(0, 78),
      acuerdoId,
      titulo: ev.titulo || 'Evento del acuerdo',
      detalle: ev.detalle || '',
      color: ev.color || 'green',
      orden: idx
    };
  });

  await EventoAcuerdo.bulkCreate(filas);
}

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearAcuerdo);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearAcuerdo(registro);
};

const create = async (payload) => {
  let nuevoId = payload.id;
  if (!nuevoId) {
    const existentes = (await baseRepository.findAll()) || [];
    const numeros = existentes
      .map((a) => Number(String(a.id).replace(/\D/g, '')))
      .filter(Number.isFinite);
    nuevoId = `A-${Math.max(2000, ...numeros) + 1}`;
  }

  let avisoFk = payload.avisoId || null;
  if (avisoFk) {
    const existeAviso = await Aviso.findByPk(avisoFk);
    if (!existeAviso) avisoFk = null;
  }

  const nuevo = {
    id: nuevoId,
    ofertaId: payload.ofertaId || null,
    avisoId: avisoFk,
    vendedorId: payload.vendedorId,
    compradorId: payload.compradorId,
    montoAcordado: Number(payload.montoAcordado || 0),
    estado: payload.estado || 'Esperando respuesta',
    motivoCancelacion: payload.motivoCancelacion ?? null,
    puntoEncuentro: payload.puntoEncuentro ?? null,
    fechaEncuentro: payload.fechaEncuentro ?? null,
    franjaHoraria: payload.franjaHoraria ?? null,
    mensajePropuesta: payload.mensajePropuesta ?? null,
    propuestaPor: payload.propuestaPor ?? null,
    codigoEntrega: payload.codigoEntrega ?? null,
    confirmadoVendedor: Boolean(payload.confirmadoVendedor),
    confirmadoComprador: Boolean(payload.confirmadoComprador),
    fechaConfirmacionVendedor: payload.fechaConfirmacionVendedor ?? null,
    fechaConfirmacionComprador: payload.fechaConfirmacionComprador ?? null,
    pendienteCalificar: Boolean(payload.pendienteCalificar),
    otrasOfertasRechazadas: payload.otrasOfertasRechazadas ?? null,
    fechaGeneracion: payload.fechaGeneracion || obtenerFechaHoy()
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  if (Array.isArray(payload.trazabilidad)) {
    await sincronizarEventos(nuevoId, payload.trazabilidad);
  }

  return await findOne(nuevoId);
};

const update = async (payload) => {
  const actualizado = await baseRepository.update(payload);
  if (!actualizado) return null;

  if (Array.isArray(payload.trazabilidad)) {
    await sincronizarEventos(payload.id, payload.trazabilidad);
  }

  return await findOne(payload.id);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
