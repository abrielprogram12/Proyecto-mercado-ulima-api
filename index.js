import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import usuariosRoutes from './src/routes/usuarios.routes.js';
import avisosRoutes from './src/routes/avisos.routes.js';
import ofertasRoutes from './src/routes/ofertas.routes.js';
import acuerdosRoutes from './src/routes/acuerdos.routes.js';
import calificacionesRoutes from './src/routes/calificaciones.routes.js';
import reportesRoutes from './src/routes/reportes.routes.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, resp) => {
  return resp.status(200).json({
    mensaje: 'API Tablón ULima - Mercado de libros y materiales usados'
  });
});

app.use('/usuarios', usuariosRoutes);
app.use('/avisos', avisosRoutes);
app.use('/ofertas', ofertasRoutes);
app.use('/acuerdos', acuerdosRoutes);
app.use('/calificaciones', calificacionesRoutes);
app.use('/reportes', reportesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
