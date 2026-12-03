import RepositoryBase from './RepositoryBase.js';
import {
  Aviso,
  Categoria,
  Usuario,
  FotoAviso,
  Oferta
} from '../models/relaciones.js';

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
      model: Categoria,
      as: 'categoriaInfo',
      attributes: ['id', 'nombre']
    },
    {
      model: Usuario,
      as: 'vendedor',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    },
    {
      model: FotoAviso,
      as: 'fotosAviso'
    },
    {
      model: Oferta,
      as: 'ofertas',
      attributes: ['id', 'monto', 'estado', 'compradorId']
    }
  ]
};

function formatearAviso(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const vendedor = plano.vendedor || null;
  const fotosOrdenadas = [...(plano.fotosAviso || [])]
    .sort((a, b) => a.orden - b.orden)
    .map((f) => ({
      id: f.id,
      etiqueta: f.etiqueta,
      url: f.url,
      nombre: f.nombre,
      principal: f.principal
    }));

  return {
    id: plano.id,
    titulo: plano.titulo,
    descripcion: plano.descripcion,
    categoriaId: plano.categoriaId,
    categoria: plano.categoriaInfo?.nombre || 'Libros de texto',
    curso: plano.curso,
    condicion: plano.condicion,
    precio: plano.precio,
    aceptaOfertas: plano.aceptaOfertas,
    montoMinimo: plano.montoMinimo,
    estado: plano.estado,
    fechaPublicacion: plano.fechaPublicacion,
    fechaVenta: plano.fechaVenta,
    vendedorId: plano.vendedorId,
    vendedorNombre: vendedor
      ? `${vendedor.nombres} ${vendedor.apellidos}`.trim()
      : '',
    fotos: fotosOrdenadas,
    ofertasCount: Array.isArray(plano.ofertas) ? plano.ofertas.length : 0,
    vendedor
  };
}

async function resolverCategoriaId(nombreCategoria, categoriaIdActual) {
  if (nombreCategoria) {
    const [cat] = await Categoria.findOrCreate({
      where: { nombre: nombreCategoria.trim() },
      defaults: { nombre: nombreCategoria.trim() }
    });
    return cat.id;
  }
  if (categoriaIdActual) return categoriaIdActual;
  const primera = await Categoria.findOne();
  return primera ? primera.id : 1;
}

async function sincronizarFotos(avisoId, fotos) {
  await FotoAviso.destroy({ where: { avisoId } });
  if (!Array.isArray(fotos) || fotos.length === 0) return;

  const filas = fotos.map((f, idx) => {
    const baseId = String(f.id || `foto-${Date.now()}-${idx}`);
    const idFinal = baseId.startsWith(`${avisoId}-`)
      ? baseId
      : `${avisoId}-${baseId}`;
    return {
      id: idFinal.slice(0, 78),
      avisoId,
      etiqueta: f.etiqueta || f.nombre || `Fotografía ${idx + 1}`,
      url: f.url || f.dataUrl || null,
      nombre: f.nombre || null,
      principal: Boolean(f.principal ?? idx === 0),
      orden: idx
    };
  });

  await FotoAviso.bulkCreate(filas);
}

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearAviso);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearAviso(registro);
};

const create = async (payload) => {
  const nuevoId = payload.id || `av-${Date.now()}`;
  const estadoInicial = payload.estado || 'Publicado';
  const categoriaId = await resolverCategoriaId(
    payload.categoria,
    payload.categoriaId
  );

  const nuevo = {
    id: nuevoId,
    titulo: payload.titulo || 'Aviso sin título',
    descripcion: payload.descripcion || '',
    categoriaId,
    vendedorId: payload.vendedorId,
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
    fechaVenta: payload.fechaVenta ?? null
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  if (Array.isArray(payload.fotos)) {
    await sincronizarFotos(nuevoId, payload.fotos);
  }

  return await findOne(nuevoId);
};

const update = async (payload) => {
  const copia = { ...payload };
  if (payload.categoria) {
    copia.categoriaId = await resolverCategoriaId(
      payload.categoria,
      payload.categoriaId
    );
  }

  const actualizado = await baseRepository.update(copia);
  if (!actualizado) return null;

  if (Array.isArray(payload.fotos)) {
    await sincronizarFotos(payload.id, payload.fotos);
  }

  return await findOne(payload.id);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
