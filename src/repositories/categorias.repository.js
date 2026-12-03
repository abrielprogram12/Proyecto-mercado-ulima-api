import RepositoryBase from './RepositoryBase.js';
import { Categoria, Aviso } from '../models/relaciones.js';

const baseRepository = new RepositoryBase(Categoria);

const opcionesAsociacion = {
  include: [
    {
      model: Aviso,
      as: 'avisos',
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

const create = async (payload) => {
  return await baseRepository.create({
    nombre: (payload.nombre || '').trim()
  });
};

const update = async (payload) => {
  return await baseRepository.update(payload);
};

const remove = async (id) => {
  return await baseRepository.remove(id);
};

const repository = { findAll, findOne, create, update, remove };

export default repository;
