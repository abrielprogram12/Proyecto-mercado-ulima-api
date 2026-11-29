import model from '../models/usuarios.js';

let usuarios = [...model];

const findAll = () => {
  return usuarios;
};

const findOne = (id) => {
  return usuarios.find((u) => String(u.id) === String(id)) || null;
};

const create = (payload) => {
  const nuevo = {
    id: payload.id || `u-${Date.now()}`,
    nombres: payload.nombres || '',
    apellidos: payload.apellidos || '',
    correo: (payload.correo || '').trim().toLowerCase(),
    password: payload.password || 'Password123',
    carrera: payload.carrera || 'Ing. de Sistemas',
    ciclo: payload.ciclo || 'Quinto',
    telefono: payload.telefono || '987 654 321',
    puntoEncuentroPreferido: payload.puntoEncuentroPreferido || 'Biblioteca',
    rol: payload.rol || 'usuario',
    estadoCuenta: payload.estadoCuenta || 'Activa',
    reputacion: payload.reputacion ?? 5.0,
    totalCalificaciones: payload.totalCalificaciones ?? 0,
    acuerdosCerrados: payload.acuerdosCerrados ?? 0,
    avisosPublicadosCount: payload.avisosPublicadosCount ?? 0,
    entregasConfirmadasPct: payload.entregasConfirmadasPct ?? 100,
    tiempoRespuesta: payload.tiempoRespuesta || '1 d',
    fechaRegistro: payload.fechaRegistro || '16/10/2026',
    antiguedadTexto: payload.antiguedadTexto || 'en el tablón desde octubre de 2026',
    reportesAcumulados: payload.reportesAcumulados ?? 0,
    verificado: payload.verificado ?? true
  };
  usuarios.push(nuevo);
  return nuevo;
};

const update = (payload) => {
  const index = usuarios.findIndex((u) => String(u.id) === String(payload.id));
  if (index > -1) {
    usuarios[index] = {
      ...usuarios[index],
      ...payload
    };
    return usuarios[index];
  }
  return null;
};

const remove = (id) => {
  const index = usuarios.findIndex((u) => String(u.id) === String(id));
  if (index > -1) {
    usuarios.splice(index, 1);
    return true;
  }
  return false;
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
