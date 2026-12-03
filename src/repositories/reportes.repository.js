import RepositoryBase from './RepositoryBase.js';
import {
  Reporte,
  Aviso,
  Categoria,
  Usuario
} from '../models/relaciones.js';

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
      model: Aviso,
      as: 'aviso',
      include: [
        {
          model: Categoria,
          as: 'categoriaInfo',
          attributes: ['id', 'nombre']
        }
      ]
    },
    {
      model: Usuario,
      as: 'usuarioReportado',
      attributes: [
        'id',
        'nombres',
        'apellidos',
        'estadoCuenta',
        'reputacion',
        'acuerdosCerrados'
      ],
      include: [
        {
          model: Reporte,
          as: 'reportesRecibidos',
          attributes: ['id']
        }
      ]
    },
    {
      model: Usuario,
      as: 'reportante',
      attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
    }
  ]
};

function formatearReporte(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const aviso = plano.aviso || null;
  const reportado = plano.usuarioReportado || null;
  const reportante = plano.reportante || null;

  const nombreReportado = reportado
    ? `${reportado.nombres} ${reportado.apellidos}`.trim()
    : '';
  const totalReportesUsuario = Array.isArray(reportado?.reportesRecibidos)
    ? reportado.reportesRecibidos.length
    : 0;

  const nombreCompletoReportante = reportante
    ? `${reportante.nombres} ${reportante.apellidos}`.trim()
    : 'Visitante no autenticado';
  const nombreCortoReportante = reportante
    ? `${reportante.nombres.split(' ')[0]} ${reportante.apellidos.split(' ')[0]}`.trim()
    : 'Visitante';

  const esAviso = plano.tipo === 'Aviso';
  const elementoId =
    plano.avisoId || plano.elementoCodigo || plano.usuarioReportadoId || '';
  const elementoTitulo = esAviso
    ? aviso?.titulo || plano.elementoReferencia || 'Aviso reportado'
    : nombreReportado || plano.elementoReferencia || 'Usuario reportado';

  const elementoSubtitulo = esAviso
    ? aviso
      ? `Aviso de ${nombreReportado}`
      : plano.elementoDetalle || 'Aviso retirado'
    : `${totalReportesUsuario} ${
        totalReportesUsuario === 1 ? 'reporte acumulado' : 'reportes acumulados'
      }`;

  const elementoCategoria = esAviso
    ? aviso
      ? `${aviso.categoriaInfo?.nombre || 'Material'} · ${
          aviso.curso || 'sin curso asociado'
        } · publicado el ${aviso.fechaPublicacion}`
      : plano.elementoDetalle || null
    : null;

  return {
    id: plano.id,
    tipo: plano.tipo,
    elementoId,
    elementoTitulo,
    elementoSubtitulo,
    elementoPrecio: esAviso ? aviso?.precio ?? plano.elementoPrecioRef : null,
    elementoCategoria,
    usuarioReportadoId: plano.usuarioReportadoId,
    usuarioReportadoNombre: nombreReportado,
    usuarioReportadoReputacion: reportado?.reputacion ?? 0,
    usuarioReportadoReportes: totalReportesUsuario,
    usuarioReportadoAcuerdos: reportado?.acuerdosCerrados ?? 0,
    motivo: plano.motivo,
    descripcion: plano.descripcion,
    reportanteId: plano.reportanteId || 'visitante',
    reportanteNombre: nombreCortoReportante,
    reportanteNombreCompleto: nombreCompletoReportante,
    reportanteCarrera: reportante?.carrera || 'Sin sesión activa',
    reportanteReputacion: reportante?.reputacion ?? null,
    fecha: plano.fecha,
    hora: plano.hora,
    estado: plano.estado,
    notaBitacora: plano.notaBitacora,
    aviso,
    usuarioReportado: reportado,
    reportante
  };
}

const normalizarUsuarioFk = async (posibleId) => {
  if (!posibleId || posibleId === 'visitante') {
    return null;
  }
  const existe = await Usuario.findByPk(posibleId);
  return existe ? posibleId : null;
};

const normalizarAvisoFk = async (tipo, posibleId) => {
  if (tipo !== 'Aviso' || !posibleId) {
    return null;
  }
  const existe = await Aviso.findByPk(posibleId);
  return existe ? posibleId : null;
};

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearReporte);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearReporte(registro);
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

  const tipo = payload.tipo || 'Aviso';
  const elementoCodigo = payload.elementoId || payload.elementoCodigo || '';
  const avisoFk = await normalizarAvisoFk(
    tipo,
    payload.avisoId || elementoCodigo
  );
  const usuarioReportadoFk = await normalizarUsuarioFk(
    payload.usuarioReportadoId
  );
  const reportanteFk = await normalizarUsuarioFk(payload.reportanteId);

  const nuevo = {
    id: nuevoCodigo,
    tipo,
    avisoId: avisoFk,
    elementoCodigo,
    elementoReferencia:
      payload.elementoTitulo || payload.elementoReferencia || '',
    elementoDetalle:
      payload.elementoCategoria || payload.elementoSubtitulo || null,
    elementoPrecioRef: payload.elementoPrecio ?? null,
    usuarioReportadoId: usuarioReportadoFk,
    reportanteId: reportanteFk,
    motivo: payload.motivo || '',
    descripcion: payload.descripcion || '',
    fecha: payload.fecha || obtenerFechaHoy(),
    hora: payload.hora || obtenerHoraHoy(),
    estado: payload.estado || 'Nuevo',
    notaBitacora: payload.notaBitacora || ''
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  return await findOne(nuevoCodigo);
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
  if ('avisoId' in copia) {
    copia.avisoId = await normalizarAvisoFk(
      copia.tipo || 'Aviso',
      copia.avisoId
    );
  }

  const actualizado = await baseRepository.update(copia);
  if (!actualizado) return null;

  return await findOne(payload.id);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
