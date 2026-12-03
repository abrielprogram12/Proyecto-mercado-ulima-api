import repository from '../repositories/usuarios.repository.js';

const login = async (payload) => {
  const correo = (
    payload.correo ||
    payload.email ||
    payload.usuario ||
    ''
  )
    .trim()
    .toLowerCase();
  const password = payload.password || '';

  if (!correo || !password) {
    return null;
  }

  const usuario = await repository.findByCorreo(correo);
  if (usuario && usuario.password === password) {
    return usuario;
  }

  return null;
};

const service = { login };

export default service;
