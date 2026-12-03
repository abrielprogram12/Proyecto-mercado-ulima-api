import repository from '../repositories/usuarios.repository.js';
import service from '../services/auth.service.js';

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  if (respuesta) {
    return resp.status(200).json(respuesta);
  }
  return resp.status(500).json({ message: 'Error al consultar usuarios' });
};

const findOne = async (req, resp) => {
  const id = req.params.id;
  const respuesta = await repository.findOne(id);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  }
  return resp.status(404).json({ message: 'No encontrado' });
};

const create = async (req, resp) => {
  const payload = req.body;
  const respuesta = await repository.create(payload);
  if (respuesta) {
    return resp.status(201).json(respuesta);
  }
  return resp.status(400).json({ message: 'No se pudo registrar el usuario' });
};

const update = async (req, resp) => {
  const payload = {
    ...req.body,
    id: req.params.id ?? req.body.id
  };
  const respuesta = await repository.update(payload);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  }
  return resp.status(404).json({ message: 'No encontrado' });
};

const remove = async (req, resp) => {
  const id = req.params.id;
  const respuesta = await repository.remove(id);
  if (respuesta) {
    return resp.status(200).json({ deleted: true, id });
  }
  return resp.status(404).json({ message: 'No encontrado' });
};

const login = async (req, resp) => {
  const payload = req.body;
  const respuesta = await service.login(payload);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  }
  return resp.status(401).json({ message: 'Credenciales inválidas' });
};

const controller = { findAll, findOne, create, update, remove, login };

export default controller;
