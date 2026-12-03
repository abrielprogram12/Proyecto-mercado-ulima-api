import RepositoryBase from './RepositoryBase.js';
import { Acuerdo, Aviso, Usuario, Oferta } from '../models/index.js';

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
      attributes: ['id', 'titulo', 'categoria', 'curso', 'condicion', 'precio']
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
  let nuevoId = payload.id;
  if (!nuevoId) {
    const existentes = (await baseRepository.findAll()) || [];
    const numeros = existentes
      .map((a) => Number(String(a.id).replace(/\D/g, '')))
      .filter(Number.isFinite);
    nuevoId = `A-${Math.max(2000, ...numeros) + 1}`;
  }

  const nuevo = {
    id: nuevoId,
    ofertaId: payload.ofertaId || null,
    avisoId: payload.avisoId || null,
    avisoTitulo: payload.avisoTitulo || '',
    avisoSubtitulo: payload.avisoSubtitulo || '',
    precioPedido: Number(payload.precioPedido || 0),
    montoAcordado: Number(payload.montoAcordado || 0),
    vendedorId: payload.vendedorId,
    vendedorNombre: payload.vendedorNombre || '',
    vendedorTelefono: payload.vendedorTelefono || '',
    compradorId: payload.compradorId,
    compradorNombre: payload.compradorNombre || '',
    compradorCarrera: payload.compradorCarrera || '',
    compradorReputacion: Number(payload.compradorReputacion ?? 5.0),
    compradorTelefono: payload.compradorTelefono || '',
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
    fechaGeneracion: payload.fechaGeneracion || obtenerFechaHoy(),
    trazabilidad: Array.isArray(payload.trazabilidad) ? payload.trazabilidad : []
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
