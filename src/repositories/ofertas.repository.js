import RepositoryBase from './RepositoryBase.js';
import {
  Oferta,
  MovimientoOferta,
  Aviso,
  Usuario,
  Acuerdo
} from '../models/relaciones.js';

const baseRepository = new RepositoryBase(Oferta);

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
          model: Usuario,
          as: 'vendedor',
          attributes: ['id', 'nombres', 'apellidos', 'carrera', 'reputacion']
        }
      ]
    },
    {
      model: Usuario,
      as: 'comprador',
      attributes: [
        'id',
        'nombres',
        'apellidos',
        'carrera',
        'ciclo',
        'reputacion',
        'acuerdosCerrados'
      ]
    },
    {
      model: Acuerdo,
      as: 'acuerdo',
      attributes: ['id', 'estado', 'montoAcordado']
    },
    {
      model: MovimientoOferta,
      as: 'movimientosOferta',
      include: [
        {
          model: Usuario,
          as: 'autor',
          attributes: ['id', 'nombres', 'apellidos']
        }
      ]
    }
  ]
};

function formatearOferta(registro) {
  if (!registro) return null;
  const plano = registro.toJSON ? registro.toJSON() : registro;
  const aviso = plano.aviso || null;
  const vendedor = aviso?.vendedor || null;
  const comprador = plano.comprador || null;

  const movimientos = [...(plano.movimientosOferta || [])]
    .sort((a, b) => a.orden - b.orden)
    .map((m) => ({
      id: m.id,
      autorId: m.autorId,
      autorNombre: m.autor
        ? `${m.autor.nombres} ${m.autor.apellidos}`.trim()
        : m.rolAutor === 'vendedor'
        ? 'Vendedor'
        : 'Comprador',
      rolAutor: m.rolAutor,
      tipo: m.tipo,
      monto: m.monto,
      notaMonto: m.notaMonto,
      mensaje: m.mensaje,
      fechaHora: m.fechaHora
    }));

  return {
    id: plano.id,
    avisoId: plano.avisoId,
    avisoTitulo: aviso?.titulo || '',
    precioPedido: aviso?.precio ?? 0,
    montoMinimo: aviso?.montoMinimo ?? 0,
    vendedorId: aviso?.vendedorId || '',
    vendedorNombre: vendedor
      ? `${vendedor.nombres} ${vendedor.apellidos}`.trim()
      : '',
    vendedorReputacion: vendedor?.reputacion ?? 0,
    compradorId: plano.compradorId,
    compradorNombre: comprador
      ? `${comprador.nombres} ${comprador.apellidos}`.trim()
      : '',
    compradorCarrera: comprador?.carrera || '',
    compradorCiclo: comprador?.ciclo || '',
    compradorReputacion: comprador?.reputacion ?? 5.0,
    compradorAcuerdos: comprador?.acuerdosCerrados ?? 0,
    monto: plano.monto,
    montoContraoferta: plano.montoContraoferta,
    mensaje: plano.mensaje,
    estado: plano.estado,
    acuerdoId: plano.acuerdoId,
    fecha: plano.fecha,
    fechaVencimiento: plano.fechaVencimiento,
    movimientos,
    aviso,
    comprador
  };
}

async function sincronizarMovimientos(ofertaId, movimientos, compradorIdFallback) {
  await MovimientoOferta.destroy({ where: { ofertaId } });
  if (!Array.isArray(movimientos) || movimientos.length === 0) return;

  const filas = [];
  for (let idx = 0; idx < movimientos.length; idx++) {
    const m = movimientos[idx];
    let autorFk = m.autorId || compradorIdFallback || null;
    if (autorFk) {
      const existe = await Usuario.findByPk(autorFk);
      if (!existe) autorFk = null;
    }

    const baseId = String(m.id || `m-${idx + 1}`);
    const idFinal = baseId.startsWith(`${ofertaId}-`)
      ? baseId
      : `${ofertaId}-${baseId}`;

    filas.push({
      id: idFinal.slice(0, 78),
      ofertaId,
      autorId: autorFk,
      rolAutor: m.rolAutor || 'comprador',
      tipo: m.tipo || 'Oferta enviada',
      monto: Number(m.monto || 0),
      notaMonto: m.notaMonto ?? null,
      mensaje: m.mensaje || '',
      fechaHora: m.fechaHora || `${obtenerFechaHoy()} · ${obtenerHoraHoy()}`,
      orden: idx
    });
  }

  await MovimientoOferta.bulkCreate(filas);
}

const findAll = async () => {
  const registros = await baseRepository.findAll(opcionesAsociacion);
  if (!registros) return null;
  return registros.map(formatearOferta);
};

const findOne = async (id) => {
  const registro = await baseRepository.findOne(id, opcionesAsociacion);
  return formatearOferta(registro);
};

const create = async (payload) => {
  const nuevoId = payload.id || `of-${Date.now()}`;
  const montoNum = Number(payload.monto || 0);
  const fechaHoy = obtenerFechaHoy();

  const nuevo = {
    id: nuevoId,
    avisoId: payload.avisoId,
    compradorId: payload.compradorId,
    acuerdoId: payload.acuerdoId ?? null,
    monto: montoNum,
    montoContraoferta: payload.montoContraoferta ?? null,
    mensaje: payload.mensaje || '',
    estado: payload.estado || 'Enviada',
    fecha: payload.fecha || fechaHoy,
    fechaVencimiento: payload.fechaVencimiento ?? null
  };

  const creado = await baseRepository.create(nuevo);
  if (!creado) return null;

  const movimientosIniciales = Array.isArray(payload.movimientos)
    ? payload.movimientos
    : [
        {
          id: `m-${Date.now()}`,
          autorId: payload.compradorId,
          rolAutor: 'comprador',
          tipo: 'Oferta enviada',
          monto: montoNum,
          mensaje: payload.mensaje || '',
          fechaHora: `${fechaHoy} · ${obtenerHoraHoy()}`
        }
      ];

  await sincronizarMovimientos(
    nuevoId,
    movimientosIniciales,
    payload.compradorId
  );

  return await findOne(nuevoId);
};

const update = async (payload) => {
  const actualizado = await baseRepository.update(payload);
  if (!actualizado) return null;

  if (Array.isArray(payload.movimientos)) {
    await sincronizarMovimientos(
      payload.id,
      payload.movimientos,
      actualizado.compradorId
    );
  }

  return await findOne(payload.id);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
