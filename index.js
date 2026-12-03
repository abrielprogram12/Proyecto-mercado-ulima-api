import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import inicializarBaseDatos from './src/seed/initDatabase.js';

import categoriasRoutes from './src/routes/categorias.routes.js';
import usuariosRoutes from './src/routes/usuarios.routes.js';
import avisosRoutes from './src/routes/avisos.routes.js';
import ofertasRoutes from './src/routes/ofertas.routes.js';
import acuerdosRoutes from './src/routes/acuerdos.routes.js';
import calificacionesRoutes from './src/routes/calificaciones.routes.js';
import reportesRoutes from './src/routes/reportes.routes.js';

dotenv.config({
  path: fileURLToPath(new URL('./.env', import.meta.url)),
  quiet: true
});

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use(async (req, resp, next) => {
  try {
    await inicializarBaseDatos();
    next();
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
    return resp.status(500).json({
      message: 'Error de conexión con la base de datos PostgreSQL'
    });
  }
});

app.get('/', (req, resp) => {
  return resp.status(200).json({
    mensaje: 'API Tablón ULima - Mercado de libros y materiales usados',
    estado: 'Conectado a PostgreSQL con Sequelize'
  });
});

app.use('/categorias', categoriasRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/avisos', avisosRoutes);
app.use('/ofertas', ofertasRoutes);
app.use('/acuerdos', acuerdosRoutes);
app.use('/calificaciones', calificacionesRoutes);
app.use('/reportes', reportesRoutes);

if (!process.env.VERCEL) {
  inicializarBaseDatos()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Servidor iniciado en http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error('No se pudo iniciar el servidor por error en BD:', error);
    });
}

export default app;
