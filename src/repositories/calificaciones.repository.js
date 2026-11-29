import model from '../models/calificaciones.js';

let calificaciones = [...model];

const findAll = () => {
  return calificaciones;
};

const findOne = (id) => {
  return calificaciones.find((c) => String(c.id) === String(id)) || null;
};

const create = (payload) => {
  const nuevo = {
    id: payload.id || `cal-${Date.now()}`,
    acuerdoId: payload.acuerdoId || 'A-2201',
    avisoTitulo: payload.avisoTitulo || '',
    emisorId: payload.emisorId || 'u-1',
    emisorNombre: payload.emisorNombre || '',
    emisorCarrera: payload.emisorCarrera || '',
    receptorId: payload.receptorId || 'u-6',
    receptorNombre: payload.receptorNombre || '',
    receptorCarrera: payload.receptorCarrera || '',
    puntaje: Number(payload.puntaje || 5),
    aspectos: Array.isArray(payload.aspectos) ? payload.aspectos : [],
    comentario: payload.comentario || '',
    fecha: payload.fecha || '01/09/2026',
    editableHasta: payload.editableHasta || '08/09/2026',
    dentroDePlazo: payload.dentroDePlazo ?? true
  };
  calificaciones.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = calificaciones.findIndex((c) => String(c.id) === String(payload.id));
  if (index > -1) {
    calificaciones[index] = {
      ...calificaciones[index],
      ...payload
    };
    return calificaciones[index];
  }
  return null;
};

const remove = (id) => {
  const index = calificaciones.findIndex((c) => String(c.id) === String(id));
  if (index > -1) {
    calificaciones.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
