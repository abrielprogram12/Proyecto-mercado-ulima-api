import RepositoryBase from './RepositoryBase.js';
import { Aviso, Usuario, Oferta } from '../models/index.js';

const baseRepository = new RepositoryBase(Aviso);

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
      model: Usuario,
      as: 'vendedor',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    },
    {
      model: Oferta,
      as: 'ofertas',
      attributes: ['id', 'monto', 'estado', 'compradorId']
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
  const estadoInicial = payload.estado || 'Publicado';
  let vendedorNombre = payload.vendedorNombre || '';
  if (!vendedorNombre && payload.vendedorId) {
    const vendedor = await Usuario.findByPk(payload.vendedorId);
    if (vendedor) {
      vendedorNombre = `${vendedor.nombres} ${vendedor.apellidos}`.trim();
    }
  }

  const nuevo = {
    id: payload.id || `av-${Date.now()}`,
    titulo: payload.titulo || 'Aviso sin título',
    descripcion: payload.descripcion || '',
    categoria: payload.categoria || 'Libros de texto',
    curso: payload.curso || '',
    condicion: payload.condicion || 'Muy buen estado',
    precio: Number(payload.precio || 0),
    aceptaOfertas: Boolean(payload.aceptaOfertas),
    montoMinimo: payload.aceptaOfertas
      ? Number(payload.montoMinimo || payload.precio || 0)
      : Number(payload.precio || 0),
    estado: estadoInicial,
    fechaPublicacion:
      payload.fechaPublicacion ||
      (estadoInicial === 'Borrador' ? 'Sin publicar' : obtenerFechaHoy()),
    fechaVenta: payload.fechaVenta ?? null,
    vendedorId: payload.vendedorId,
    vendedorNombre,
    fotos: Array.isArray(payload.fotos) ? payload.fotos : [],
    ofertasCount: Number(payload.ofertasCount || 0)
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
