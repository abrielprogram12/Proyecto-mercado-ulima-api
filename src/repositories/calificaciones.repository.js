import RepositoryBase from './RepositoryBase.js';
import {
  Calificacion,
  Aviso,
  Usuario,
  Acuerdo
} from '../models/relaciones.js';

const baseRepository = new RepositoryBase(Calificacion);

function obtenerFechaHoy() {
  const ahora = new Date();
  const d = String(ahora.getDate()).padStart(2, '0');
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const y = ahora.getFullYear();
  return `${d}/${m}/${y}`;
}

function sumarDiasHoy(dias) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  const d = String(fecha.getDate()).padStart(2, '0');
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const y = fecha.getFullYear();
  return `${d}/${m}/${y}`;
}

const opcionesAsociacion = {
  include: [
    {
      model: Aviso,
      as: 'aviso',
      attributes: ['id', 'titulo']
    },
    {
      model: Usuario,
      as: 'emisor',
      attributes: ['id', 'nombres', 'apellidos', 'carrera']
    },
    {
      model: Usuario,
      as: 'receptor',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    },
    {
      model: Acuerdo,
      as: 'acuerdo',
      attributes: ['id', 'avisoId', 'estado'],
      include: [
        {
          model: Aviso,
          as: 'aviso',
          attributes: ['id', 'titulo']
        }
      ]
    }
  ]
};

function formatearCalificacion(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const emisor = plano.emisor || null;
  const receptor = plano.receptor || null;
  const avisoTitulo =
    plano.aviso?.titulo ||
    plano.acuerdo?.aviso?.titulo ||
    'Acuerdo de entrega';

  const aspectos = plano.aspectosTexto
    ? plano.aspectosTexto
        .split(' | ')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return {
    id: plano.id,
    acuerdoId: plano.acuerdoId,
    avisoId: plano.avisoId || plano.acuerdo?.avisoId || null,
    avisoTitulo,
    emisorId: plano.emisorId,
    emisorNombre: emisor
      ? `${emisor.nombres} ${emisor.apellidos}`.trim()
      : '',
    emisorCarrera: emisor?.carrera || '',
    rolEmisor: plano.rolEmisor,
    rolReceptorEnAcuerdo: plano.rolReceptorEnAcuerdo,
    receptorId: plano.receptorId,
    receptorNombre: receptor
      ? `${receptor.nombres} ${receptor.apellidos}`.trim()
      : '',
    receptorCarrera: receptor?.carrera || '',
    puntaje: plano.puntaje,
    aspectos,
    comentario: plano.comentario,
    fecha: plano.fecha,
    editableHasta: plano.editableHasta,
    dentroDePlazo: plano.dentroDePlazo,
    emisor,
    receptor
  };
}

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearCalificacion);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearCalificacion(registro);
};

const create = async (payload) => {
  const nuevoId = payload.id || `cal-${Date.now()}`;
  let avisoFk = payload.avisoId || null;

  if (!avisoFk && payload.acuerdoId) {
    const acuerdo = await Acuerdo.findByPk(payload.acuerdoId);
    if (acuerdo?.avisoId) {
      avisoFk = acuerdo.avisoId;
    }
  }

  if (avisoFk) {
    const existeAviso = await Aviso.findByPk(avisoFk);
    if (!existeAviso) avisoFk = null;
  }

  const aspectosTexto = Array.isArray(payload.aspectos)
    ? payload.aspectos.join(' | ')
    : payload.aspectosTexto || '';

  const nuevo = {
    id: nuevoId,
    acuerdoId: payload.acuerdoId || null,
    avisoId: avisoFk,
    emisorId: payload.emisorId,
    receptorId: payload.receptorId,
    rolEmisor: payload.rolEmisor ?? null,
    rolReceptorEnAcuerdo: payload.rolReceptorEnAcuerdo ?? null,
    puntaje: Number(payload.puntaje || 5),
    aspectosTexto,
    comentario: payload.comentario || '',
    fecha: payload.fecha || obtenerFechaHoy(),
    editableHasta: payload.editableHasta || sumarDiasHoy(7),
    dentroDePlazo: payload.dentroDePlazo ?? true
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  return await findOne(nuevoId);
};

const update = async (payload) => {
  const copia = { ...payload };
  if (Array.isArray(payload.aspectos)) {
    copia.aspectosTexto = payload.aspectos.join(' | ');
  }

  const actualizado = await baseRepository.update(copia);
  if (!actualizado) return null;

  return await findOne(payload.id);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
