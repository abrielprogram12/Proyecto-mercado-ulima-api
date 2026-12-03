import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import pg from 'pg';
import { Sequelize } from 'sequelize';

dotenv.config({
  path: fileURLToPath(new URL('../../.env', import.meta.url)),
  quiet: true
});

pg.types.setTypeParser(1700, (valor) =>
  valor === null ? null : parseFloat(valor)
);

const cadenaConexion =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.STORAGE_URL ||
  '';

function crearInstanciaSequelize() {
  if (cadenaConexion) {
    const url = new URL(cadenaConexion);
    const nombreBd = decodeURIComponent(url.pathname.replace(/^\//, ''));
    const usuarioBd = decodeURIComponent(url.username);
    const passwordBd = decodeURIComponent(url.password);
    const hostBd = url.hostname;
    const puertoBd = Number(url.port || 5432);
    const esLocal = hostBd === 'localhost' || hostBd === '127.0.0.1';

    return new Sequelize(nombreBd, usuarioBd, passwordBd, {
      host: hostBd,
      port: puertoBd,
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      },
      dialectOptions: esLocal
        ? {}
        : {
            ssl: {
              require: true,
              rejectUnauthorized: false
            }
          }
    });
  }

  const hostFallback = process.env.DB_HOST || 'localhost';
  const esLocal = hostFallback === 'localhost' || hostFallback === '127.0.0.1';

  return new Sequelize(
    process.env.DB_NAME || 'neondb',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || '',
    {
      host: hostFallback,
      port: Number(process.env.DB_PORT || 5432),
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      dialectOptions: esLocal
        ? {}
        : {
            ssl: {
              require: true,
              rejectUnauthorized: false
            }
          }
    }
  );
}

const sequelize = crearInstanciaSequelize();

export default sequelize;
