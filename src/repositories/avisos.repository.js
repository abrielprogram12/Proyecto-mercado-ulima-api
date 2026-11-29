import model from '../models/avisos.js';

let avisos = [...model];

const findAll = () => {
  return avisos;
};

const findOne = (id) => {
  return avisos.find((a) => String(a.id) === String(id)) || null;
};

const create = (payload) => {
  const estadoInicial = payload.estado || 'Publicado';
  const nuevo = {
    id: payload.id || `av-${Date.now()}`,
    titulo: payload.titulo || 'Aviso sin título',
    descripcion: payload.descripcion || '',
    categoria: payload.categoria || 'Libros de texto',
    curso: payload.curso || 'Cálculo I',
    condicion: payload.condicion || 'Muy buen estado',
    precio: Number(payload.precio || 0),
    aceptaOfertas: Boolean(payload.aceptaOfertas),
    montoMinimo: payload.aceptaOfertas
      ? Number(payload.montoMinimo || payload.precio || 0)
      : Number(payload.precio || 0),
    estado: estadoInicial,
    fechaPublicacion:
      payload.fechaPublicacion ||
      (estadoInicial === 'Borrador' ? 'Sin publicar' : '17/10/2026'),
    vendedorId: payload.vendedorId || 'u-1',
    vendedorNombre: payload.vendedorNombre || 'Rosa María Quispe Ríos',
    fotos: Array.isArray(payload.fotos) ? payload.fotos : [],
    ofertasCount: Number(payload.ofertasCount || 0)
  };
  avisos.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = avisos.findIndex((a) => String(a.id) === String(payload.id));
  if (index > -1) {
    avisos[index] = {
      ...avisos[index],
      ...payload
    };
    return avisos[index];
  }
  return null;
};

const remove = (id) => {
  const index = avisos.findIndex((a) => String(a.id) === String(id));
  if (index > -1) {
    avisos.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
