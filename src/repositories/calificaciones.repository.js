import RepositoryBase from './RepositoryBase.js';
import { Calificacion, Usuario, Acuerdo } from '../models/index.js';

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
      attributes: ['id', 'avisoTitulo', 'estado']
    }
  ]
};

const findAll = async () => {
  return await baseRepository.findAll(opcionesAsociacion);
};

const findOne = async (id) => {
  return await baseRepository.findOne(id, opcionesAsociacion);
};

const create = async (payload) => {
  const nuevo = {
    id: payload.id || `cal-${Date.now()}`,
    acuerdoId: payload.acuerdoId || null,
    avisoId: payload.avisoId ?? null,
    avisoTitulo: payload.avisoTitulo || '',
    emisorId: payload.emisorId,
    emisorNombre: payload.emisorNombre || '',
    emisorCarrera: payload.emisorCarrera || '',
    rolEmisor: payload.rolEmisor ?? null,
    rolReceptorEnAcuerdo: payload.rolReceptorEnAcuerdo ?? null,
    receptorId: payload.receptorId,
    receptorNombre: payload.receptorNombre || '',
    receptorCarrera: payload.receptorCarrera || '',
    puntaje: Number(payload.puntaje || 5),
    aspectos: Array.isArray(payload.aspectos) ? payload.aspectos : [],
    comentario: payload.comentario || '',
    fecha: payload.fecha || obtenerFechaHoy(),
    editableHasta: payload.editableHasta || sumarDiasHoy(7),
    dentroDePlazo: payload.dentroDePlazo ?? true
  };

  return await baseRepository.create(nuevo);
};

const update = async (payload) => {
  return await baseRepository.update(payload);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
