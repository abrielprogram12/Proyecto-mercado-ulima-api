import repository from '../repositories/usuarios.repository.js';

const login = (payload) => {
  const usuarios = repository.findAll();
  const correo = (payload.correo || payload.email || payload.usuario || '').trim().toLowerCase();
  const password = payload.password || '';

  const usuario = usuarios.find(
    (u) => u.correo.toLowerCase() === correo && u.password === password
  );

  return usuario || null;
};

const service = { login };

export default service;
