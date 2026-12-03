import RepositoryBase from './RepositoryBase.js';
import { Reporte, Usuario } from '../models/index.js';

const baseRepository = new RepositoryBase(Reporte);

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
      model: Usuario,
      as: 'usuarioReportado',
      attributes: [
        'id',
        'nombres',
        'apellidos',
        'estadoCuenta',
        'reputacion',
        'reportesAcumulados'
      ]
    },
    {
      model: Usuario,
      as: 'reportante',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    }
  ]
};

const findAll = async () => {
  return await baseRepository.findAll(opcionesAsociacion);
};

const findOne = async (id) => {
  return await baseRepository.findOne(id, opcionesAsociacion);
};

const normalizarUsuarioFk = async (posibleId) => {
  if (!posibleId || posibleId === 'visitante') {
    return null;
  }
  const existe = await Usuario.findByPk(posibleId);
  return existe ? posibleId : null;
};

const create = async (payload) => {
  let nuevoCodigo = payload.id;
  if (!nuevoCodigo) {
    const existentes = (await baseRepository.findAll()) || [];
    const numeros = existentes
      .map((r) => Number(String(r.id).replace(/\D/g, '')))
      .filter(Number.isFinite);
    nuevoCodigo = `R-${Math.max(1042, ...numeros) + 1}`;
  }

  const usuarioReportadoFk = await normalizarUsuarioFk(
    payload.usuarioReportadoId
  );
  const reportanteFk = await normalizarUsuarioFk(payload.reportanteId);

  const nuevo = {
    id: nuevoCodigo,
    tipo: payload.tipo || 'Aviso',
    elementoId: payload.elementoId || '',
    elementoTitulo: payload.elementoTitulo || '',
    elementoSubtitulo: payload.elementoSubtitulo || '',
    elementoPrecio: payload.elementoPrecio ?? null,
    elementoCategoria: payload.elementoCategoria ?? null,
    usuarioReportadoId: usuarioReportadoFk,
    usuarioReportadoNombre: payload.usuarioReportadoNombre || '',
    usuarioReportadoReputacion: payload.usuarioReportadoReputacion ?? null,
    usuarioReportadoReportes: payload.usuarioReportadoReportes ?? null,
    usuarioReportadoAcuerdos: payload.usuarioReportadoAcuerdos ?? null,
    motivo: payload.motivo || '',
    descripcion: payload.descripcion || '',
    reportanteId: reportanteFk,
    reportanteNombre: payload.reportanteNombre || 'Visitante',
    reportanteNombreCompleto:
      payload.reportanteNombreCompleto || 'Visitante no autenticado',
    reportanteCarrera: payload.reportanteCarrera || 'Sin sesión activa',
    reportanteReputacion: payload.reportanteReputacion ?? null,
    fecha: payload.fecha || obtenerFechaHoy(),
    hora: payload.hora || obtenerHoraHoy(),
    estado: payload.estado || 'Nuevo',
    notaBitacora: payload.notaBitacora || ''
  };

  return await baseRepository.create(nuevo);
};

const update = async (payload) => {
  const copia = { ...payload };
  if ('reportanteId' in copia) {
    copia.reportanteId = await normalizarUsuarioFk(copia.reportanteId);
  }
  if ('usuarioReportadoId' in copia) {
    copia.usuarioReportadoId = await normalizarUsuarioFk(
      copia.usuarioReportadoId
    );
  }
  return await baseRepository.update(copia);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
