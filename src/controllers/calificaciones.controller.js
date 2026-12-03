import repository from '../repositories/calificaciones.repository.js';

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  if (respuesta) {
    return resp.status(200).json(respuesta);
  }
  return resp.status(500).json({ message: 'Error al consultar calificaciones' });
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
  return resp.status(400).json({ message: 'No se pudo crear la calificación' });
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

const controller = { findAll, findOne, create, update, remove };

export default controller;
