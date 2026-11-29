import model from '../models/acuerdos.js';

let acuerdos = [...model];

const findAll = () => {
  return acuerdos;
};

const findOne = (id) => {
  return acuerdos.find((a) => String(a.id) === String(id)) || null;
};

const create = (payload) => {
  const numeros = acuerdos
    .map((a) => Number(String(a.id).replace(/\D/g, '')))
    .filter(Number.isFinite);
  const nuevoId = payload.id || `A-${Math.max(2000, ...numeros) + 1}`;

  const nuevo = {
    id: nuevoId,
    ofertaId: payload.ofertaId || null,
    avisoId: payload.avisoId || 'av-101',
    avisoTitulo: payload.avisoTitulo || '',
    avisoSubtitulo: payload.avisoSubtitulo || '',
    precioPedido: Number(payload.precioPedido || 0),
    montoAcordado: Number(payload.montoAcordado || 0),
    vendedorId: payload.vendedorId || 'u-1',
    vendedorNombre: payload.vendedorNombre || '',
    vendedorTelefono: payload.vendedorTelefono || '',
    compradorId: payload.compradorId || 'u-2',
    compradorNombre: payload.compradorNombre || '',
    compradorCarrera: payload.compradorCarrera || '',
    compradorReputacion: Number(payload.compradorReputacion || 4.8),
    compradorTelefono: payload.compradorTelefono || '',
    estado: payload.estado || 'Esperando respuesta',
    puntoEncuentro: payload.puntoEncuentro ?? null,
    fechaEncuentro: payload.fechaEncuentro ?? null,
    franjaHoraria: payload.franjaHoraria ?? null,
    codigoEntrega: payload.codigoEntrega ?? null,
    confirmadoVendedor: Boolean(payload.confirmadoVendedor),
    confirmadoComprador: Boolean(payload.confirmadoComprador),
    fechaGeneracion: payload.fechaGeneracion || '04/09/2026',
    trazabilidad: Array.isArray(payload.trazabilidad) ? payload.trazabilidad : []
  };
  acuerdos.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = acuerdos.findIndex((a) => String(a.id) === String(payload.id));
  if (index > -1) {
    acuerdos[index] = {
      ...acuerdos[index],
      ...payload
    };
    return acuerdos[index];
  }
  return null;
};

const remove = (id) => {
  const index = acuerdos.findIndex((a) => String(a.id) === String(id));
  if (index > -1) {
    acuerdos.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
