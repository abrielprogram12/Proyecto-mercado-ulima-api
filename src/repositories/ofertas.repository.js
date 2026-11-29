import model from '../models/ofertas.js';

let ofertas = [...model];

const findAll = () => {
  return ofertas;
};

const findOne = (id) => {
  return ofertas.find((o) => String(o.id) === String(id)) || null;
};

const create = (payload) => {
  const montoNum = Number(payload.monto || 0);
  const nuevo = {
    id: payload.id || `of-${Date.now()}`,
    avisoId: payload.avisoId || 'av-101',
    avisoTitulo: payload.avisoTitulo || '',
    precioPedido: Number(payload.precioPedido || 0),
    montoMinimo: Number(payload.montoMinimo || 0),
    vendedorId: payload.vendedorId || 'u-1',
    vendedorNombre: payload.vendedorNombre || '',
    compradorId: payload.compradorId || 'u-2',
    compradorNombre: payload.compradorNombre || '',
    compradorCarrera: payload.compradorCarrera || 'Ing. de Sistemas',
    compradorReputacion: Number(payload.compradorReputacion || 4.8),
    monto: montoNum,
    mensaje: payload.mensaje || 'Oferta enviada al vendedor',
    estado: payload.estado || 'Enviada',
    fecha: payload.fecha || '04/09/2026',
    movimientos: Array.isArray(payload.movimientos)
      ? payload.movimientos
      : [
          {
            id: `m-${Date.now()}`,
            autorId: payload.compradorId || 'u-2',
            autorNombre: payload.compradorNombre || 'Comprador',
            rolAutor: 'comprador',
            tipo: 'Oferta enviada',
            monto: montoNum,
            mensaje: payload.mensaje || '',
            fechaHora: '04/09/2026 · 10:30'
          }
        ]
  };
  ofertas.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = ofertas.findIndex((o) => String(o.id) === String(payload.id));
  if (index > -1) {
    ofertas[index] = {
      ...ofertas[index],
      ...payload
    };
    return ofertas[index];
  }
  return null;
};

const remove = (id) => {
  const index = ofertas.findIndex((o) => String(o.id) === String(id));
  if (index > -1) {
    ofertas.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
