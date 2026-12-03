import {
  sequelize,
  Usuario,
  Aviso,
  Oferta,
  Acuerdo,
  Calificacion,
  Reporte
} from '../models/index.js';
import usuariosSeed from './usuarios.seed.js';
import avisosSeed from './avisos.seed.js';
import ofertasSeed from './ofertas.seed.js';
import acuerdosSeed from './acuerdos.seed.js';
import calificacionesSeed from './calificaciones.seed.js';
import reportesSeed from './reportes.seed.js';

let promesaInicializacion = null;

export async function inicializarBaseDatos() {
  if (!promesaInicializacion) {
    promesaInicializacion = (async () => {
      await sequelize.authenticate();
      await sequelize.sync();

      const totalUsuarios = await Usuario.count();
      if (totalUsuarios === 0) {
        await Usuario.bulkCreate(usuariosSeed);
        await Aviso.bulkCreate(avisosSeed);
        await Acuerdo.bulkCreate(acuerdosSeed);
        await Oferta.bulkCreate(ofertasSeed);
        await Calificacion.bulkCreate(calificacionesSeed);
        await Reporte.bulkCreate(reportesSeed);
        console.log('Datos iniciales cargados en PostgreSQL correctamente.');
      }
    })().catch((error) => {
      promesaInicializacion = null;
      throw error;
    });
  }

  return promesaInicializacion;
}

export default inicializarBaseDatos;
