import Sequelize from 'sequelize';
import pg from 'pg';

pg.types.setTypeParser(1700, (valor) =>
  valor === null ? null : parseFloat(valor)
);

const hostname = 'localhost';
const username = 'postgres';
const password = '';
const database = 'mercadoulimadb';
const port = 5432;
const dialect = 'postgres';

const url =
  process.env.DATABASE_URL ||
  'postgresql://neondb_owner:npg_3PCoDMN1wIiV@ep-weathered-dawn-b6ufmxwk-pooler.c-2.sa-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';

const sequelize = url
  ? new Sequelize(url, {
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      dialectOptions: {
        ssl: { require: true, rejectUnauthorized: false }
      },
      pool: { max: 2 }
    })
  : new Sequelize(database, username, password, {
      host: hostname,
      port,
      dialect,
      dialectModule: pg,
      logging: false
    });

export default sequelize;
