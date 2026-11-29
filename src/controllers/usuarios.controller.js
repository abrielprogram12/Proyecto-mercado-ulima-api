import repository from '../repositories/usuarios.repository.js';
import service from '../services/auth.service.js';

const findAll = (req, resp) => {
  const respuesta = repository.findAll();
  return resp.status(200).json(respuesta);
};

const findOne = (req, resp) => {
  const id = req.params.id;
  const respuesta = repository.findOne(id);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  } else {
    return resp.status(404).json({ message: 'No encontrado' });
  }
};

const create = (req, resp) => {
  const payload = req.body;
  const respuesta = repository.create(payload);
  return resp.status(200).json(respuesta);
};

const update = (req, resp) => {
  const payload = {
    ...req.body,
    id: req.params.id ?? req.body.id
  };
  const respuesta = repository.update(payload);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  } else {
    return resp.status(404).json({ message: 'No encontrado' });
  }
};

const remove = (req, resp) => {
  const id = req.params.id;
  const respuesta = repository.remove(id);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  } else {
    return resp.status(404).json({ message: 'No encontrado' });
  }
};

const login = (req, resp) => {
  const payload = req.body;
  const respuesta = service.login(payload);
  if (respuesta) {
    return resp.status(200).json(respuesta);
  } else {
    return resp.status(401).json({ message: 'No autorizado' });
  }
};

const controller = { findAll, findOne, create, update, remove, login };

export default controller;
