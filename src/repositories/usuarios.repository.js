import RepositoryBase from './RepositoryBase.js';
import { Usuario, Aviso } from '../models/index.js';

const baseRepository = new RepositoryBase(Usuario);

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
      as: 'avisosPublicados',
      attributes: ['id', 'titulo', 'precio', 'estado']
    }
  ]
};

const findAll = async () => {
  return await baseRepository.findAll(opcionesAsociacion);
};

const findOne = async (id) => {
  return await baseRepository.findOne(id, opcionesAsociacion);
};

const findByCorreo = async (correo) => {
  const limpio = (correo || '').trim().toLowerCase();
  if (!limpio) return null;
  const lista = await baseRepository.findAll();
  if (!lista) return null;
  return (
    lista.find((u) => (u.correo || '').toLowerCase() === limpio) || null
  );
};

const create = async (payload) => {
  const meses = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre'
  ];
  const ahora = new Date();
  const nuevo = {
    id: payload.id || `u-${Date.now()}`,
    nombres: payload.nombres || '',
    apellidos: payload.apellidos || '',
    correo: (payload.correo || '').trim().toLowerCase(),
    password: payload.password || '',
    carrera: payload.carrera || 'Ing. de Sistemas',
    ciclo: payload.ciclo || 'Quinto',
    telefono: payload.telefono || '',
    puntoEncuentroPreferido: payload.puntoEncuentroPreferido || 'Biblioteca',
    rol: payload.rol || 'usuario',
    estadoCuenta: payload.estadoCuenta || 'Activa',
    motivoBloqueo: payload.motivoBloqueo ?? null,
    reputacion: payload.reputacion ?? 5.0,
    totalCalificaciones: payload.totalCalificaciones ?? 0,
    acuerdosCerrados: payload.acuerdosCerrados ?? 0,
    avisosPublicadosCount: payload.avisosPublicadosCount ?? 0,
    entregasConfirmadasPct: payload.entregasConfirmadasPct ?? 100,
    tiempoRespuesta: payload.tiempoRespuesta || '1 d',
    fechaRegistro: payload.fechaRegistro || obtenerFechaHoy(),
    antiguedadTexto:
      payload.antiguedadTexto ||
      `en el tablón desde ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}`,
    reportesAcumulados: payload.reportesAcumulados ?? 0,
    verificado: payload.verificado ?? true,
    fotoPerfil: payload.fotoPerfil ?? null,
    favoritos: Array.isArray(payload.favoritos) ? payload.favoritos : []
  };

  return await baseRepository.create(nuevo);
};

const update = async (payload) => {
  return await baseRepository.update(payload);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = {
  findAll,
  findOne,
  findByCorreo,
  create,
  update,
  remove
};

export default repository;
