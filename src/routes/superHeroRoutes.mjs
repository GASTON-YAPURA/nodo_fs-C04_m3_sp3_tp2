import express from 'express';

import {
    obtenerSuperheroePorIdController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    obtenerTodosLosSuperheroesController, //Sprint N3 TP - N1
    crearNuevoSuperheroeController,
    actualizarSuperheroeIdController,
    eliminarSuperheroeIdController,
    eliminarSuperheroeNombreController

} from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);  

//Sprint2 - TP3
router.get('/todos', obtenerTodosLosSuperheroesController);
router.put('/actualizar-superheroe/:id', actualizarSuperheroeIdController);
router.post('/nuevo-superheroe', crearNuevoSuperheroeController);
router.delete('/eliminar-superhroe/:id', eliminarSuperheroeIdController);
router.delete('/eliminar-superheroe/nombre/:nombre', eliminarSuperheroeNombreController);

export default router;

