import express from 'express';
import cors from 'cors';

import categoriasRoutes from './src/routes/categorias.routes.js';
import usuariosRoutes from './src/routes/usuarios.routes.js';
import avisosRoutes from './src/routes/avisos.routes.js';
import ofertasRoutes from './src/routes/ofertas.routes.js';
import acuerdosRoutes from './src/routes/acuerdos.routes.js';
import calificacionesRoutes from './src/routes/calificaciones.routes.js';
import reportesRoutes from './src/routes/reportes.routes.js';

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(cors());

app.get('/', (req, resp) => {
  return resp.json({ message: 'HEALTHY', code: 200 });
});

app.use('/categorias', categoriasRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/avisos', avisosRoutes);
app.use('/ofertas', ofertasRoutes);
app.use('/acuerdos', acuerdosRoutes);
app.use('/calificaciones', calificacionesRoutes);
app.use('/reportes', reportesRoutes);

export default app;
