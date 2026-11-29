import model from '../models/reportes.js';

let reportes = [...model];

const findAll = () => {
  return reportes;
};

const findOne = (id) => {
  return reportes.find((r) => String(r.id) === String(id)) || null;
};

const create = (payload) => {
  const nuevoCodigo = payload.id || `R-${1043 + reportes.length}`;
  const nuevo = {
    id: nuevoCodigo,
    tipo: payload.tipo || 'Aviso',
    elementoId: payload.elementoId || '',
    elementoTitulo: payload.elementoTitulo || '',
    elementoSubtitulo: payload.elementoSubtitulo || '',
    usuarioReportadoId: payload.usuarioReportadoId || '',
    usuarioReportadoNombre: payload.usuarioReportadoNombre || '',
    motivo: payload.motivo || '',
    descripcion: payload.descripcion || '',
    reportanteId: payload.reportanteId || 'u-2',
    reportanteNombre: payload.reportanteNombre || 'Estudiante ULima',
    reportanteNombreCompleto: payload.reportanteNombreCompleto || 'Estudiante ULima',
    reportanteCarrera: payload.reportanteCarrera || 'Ing. de Sistemas',
    reportanteReputacion: Number(payload.reportanteReputacion || 4.8),
    fecha: payload.fecha || '04/09/2026',
    hora: payload.hora || '16:00',
    estado: payload.estado || 'Nuevo',
    notaBitacora: payload.notaBitacora || ''
  };
  reportes.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = reportes.findIndex((r) => String(r.id) === String(payload.id));
  if (index > -1) {
    reportes[index] = {
      ...reportes[index],
      ...payload
    };
    return reportes[index];
  }
  return null;
};

const remove = (id) => {
  const index = reportes.findIndex((r) => String(r.id) === String(id));
  if (index > -1) {
    reportes.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
