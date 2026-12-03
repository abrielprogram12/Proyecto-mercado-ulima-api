import RepositoryBase from './RepositoryBase.js';
import { Oferta, Aviso, Usuario, Acuerdo } from '../models/index.js';

const baseRepository = new RepositoryBase(Oferta);

function obtenerFechaHoy() {
  const ahora = new Date();
  const d = String(ahora.getDate()).padStart(2, '0');
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const y = ahora.getFullYear();
  return `${d}/${m}/${y}`;
}

function obtenerHoraHoy() {
  const ahora = new Date();
  const h = String(ahora.getHours()).padStart(2, '0');
  const min = String(ahora.getMinutes()).padStart(2, '0');
  return `${h}:${min}`;
}

const opcionesAsociacion = {
  include: [
    {
      model: Aviso,
      as: 'aviso',
      attributes: ['id', 'titulo', 'precio', 'montoMinimo', 'estado']
    },
    {
      model: Usuario,
      as: 'comprador',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    },
    {
      model: Usuario,
      as: 'vendedor',
      attributes: ['id', 'nombres', 'apellidos', 'reputacion']
    },
    {
      model: Acuerdo,
      as: 'acuerdo',
      attributes: ['id', 'estado', 'montoAcordado']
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
  const montoNum = Number(payload.monto || 0);
  const fechaHoy = obtenerFechaHoy();
  const nuevo = {
    id: payload.id || `of-${Date.now()}`,
    avisoId: payload.avisoId,
    avisoTitulo: payload.avisoTitulo || '',
    precioPedido: Number(payload.precioPedido || 0),
    montoMinimo: Number(payload.montoMinimo || 0),
    vendedorId: payload.vendedorId,
    vendedorNombre: payload.vendedorNombre || '',
    vendedorReputacion:
      payload.vendedorReputacion !== undefined
        ? Number(payload.vendedorReputacion)
        : null,
    compradorId: payload.compradorId,
    compradorNombre: payload.compradorNombre || '',
    compradorCarrera: payload.compradorCarrera || '',
    compradorCiclo: payload.compradorCiclo ?? null,
    compradorReputacion: Number(payload.compradorReputacion ?? 5.0),
    compradorAcuerdos: payload.compradorAcuerdos ?? null,
    monto: montoNum,
    montoContraoferta: payload.montoContraoferta ?? null,
    mensaje: payload.mensaje || '',
    estado: payload.estado || 'Enviada',
    acuerdoId: payload.acuerdoId ?? null,
    fecha: payload.fecha || fechaHoy,
    fechaVencimiento: payload.fechaVencimiento ?? null,
    esMejorOferta: Boolean(payload.esMejorOferta),
    movimientos: Array.isArray(payload.movimientos)
      ? payload.movimientos
      : [
          {
            id: `m-${Date.now()}`,
            autorId: payload.compradorId,
            autorNombre: payload.compradorNombre || 'Comprador',
            rolAutor: 'comprador',
            tipo: 'Oferta enviada',
            monto: montoNum,
            mensaje: payload.mensaje || '',
            fechaHora: `${fechaHoy} · ${obtenerHoraHoy()}`
          }
        ]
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
