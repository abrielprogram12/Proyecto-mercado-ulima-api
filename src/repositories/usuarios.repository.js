import RepositoryBase from './RepositoryBase.js';
import {
  Usuario,
  Aviso,
  Favorito,
  Reporte
} from '../models/relaciones.js';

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
    },
    {
      model: Favorito,
      as: 'listaFavoritos',
      attributes: ['id', 'avisoId']
    },
    {
      model: Reporte,
      as: 'reportesRecibidos',
      attributes: ['id', 'estado']
    }
  ]
};

function formatearUsuario(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const avisosPublicados = plano.avisosPublicados || [];
  const listaFavoritos = plano.listaFavoritos || [];
  const reportesRecibidos = plano.reportesRecibidos || [];

  return {
    id: plano.id,
    nombres: plano.nombres,
    apellidos: plano.apellidos,
    correo: plano.correo,
    password: plano.password,
    carrera: plano.carrera,
    ciclo: plano.ciclo,
    telefono: plano.telefono,
    puntoEncuentroPreferido: plano.puntoEncuentroPreferido,
    rol: plano.rol,
    estadoCuenta: plano.estadoCuenta,
    motivoBloqueo: plano.motivoBloqueo,
    reputacion: plano.reputacion,
    totalCalificaciones: plano.totalCalificaciones,
    acuerdosCerrados: plano.acuerdosCerrados,
    avisosPublicadosCount: avisosPublicados.length,
    entregasConfirmadasPct: plano.entregasConfirmadasPct,
    tiempoRespuesta: plano.tiempoRespuesta,
    fechaRegistro: plano.fechaRegistro,
    antiguedadTexto: plano.antiguedadTexto,
    reportesAcumulados: reportesRecibidos.length,
    verificado: plano.verificado,
    fotoPerfil: plano.fotoPerfil,
    favoritos: listaFavoritos.map((f) => f.avisoId),
    avisosPublicados
  };
}

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearUsuario);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearUsuario(registro);
};

const findByCorreo = async (correo) => {
  const limpio = (correo || '').trim().toLowerCase();
  if (!limpio) return null;
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  const encontrado = registros.find(
    (u) => (u.correo || '').toLowerCase() === limpio
  );
  return formatearUsuario(encontrado);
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
  const nuevoId = payload.id || `u-${Date.now()}`;

  const nuevo = {
    id: nuevoId,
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
    entregasConfirmadasPct: payload.entregasConfirmadasPct ?? 100,
    tiempoRespuesta: payload.tiempoRespuesta || '1 d',
    fechaRegistro: payload.fechaRegistro || obtenerFechaHoy(),
    antiguedadTexto:
      payload.antiguedadTexto ||
      `en el tablón desde ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}`,
    verificado: payload.verificado ?? true,
    fotoPerfil: payload.fotoPerfil ?? null
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  if (Array.isArray(payload.favoritos) && payload.favoritos.length > 0) {
    const idsAvisosUnicos = [...new Set(payload.favoritos)];
    for (const avisoId of idsAvisosUnicos) {
      const existeAviso = await Aviso.findByPk(avisoId);
      if (existeAviso) {
        await Favorito.create({ usuarioId: nuevoId, avisoId });
      }
    }
  }

  return await findOne(nuevoId);
};

const update = async (payload) => {
  const actualizado = await baseRepository.update(payload);
  if (!actualizado) return null;

  if (Array.isArray(payload.favoritos)) {
    await Favorito.destroy({ where: { usuarioId: payload.id } });
    const idsAvisosUnicos = [...new Set(payload.favoritos)];
    for (const avisoId of idsAvisosUnicos) {
      const existeAviso = await Aviso.findByPk(avisoId);
      if (existeAviso) {
        await Favorito.create({ usuarioId: payload.id, avisoId });
      }
    }
  }

  return await findOne(payload.id);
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
