import express from 'express';
import { connectDB } from './config/dbconfig.mjs';
import superHero from './models/SuperHero.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs'; 

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware para parsear JSON
app.use(express.json());

//Conectar a la base de datos
connectDB();

//Rutas
app.use('/api', superHeroRoutes);

//Manejo de errores para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

//Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
// Endpoint para obtener todos los superheroes

