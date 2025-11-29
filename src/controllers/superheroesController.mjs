import { 
    obtenerSuperheroePorId, 
    obtenerTodosLosSuperheroes,
    buscarSuperheroesPorAtributo, 
    obtenerSuperheroesMayoresDe30,
    obtenerTodosLosSuperheroes, //Sprint N3 TP - N1
    crearNuevoSuperheroe,
    actualizarSuperheroeId,
    eliminarSuperheroeId,
    eliminarSuperheroeNombre} 
from "../services/superheroesService.mjs";   

import { renderizarSuperheroe, renderizarListaSuperheroes } from "../views/responseView.mjs";


export async function obtenerSuperheroePorIdController(req, res) {
try{
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);

        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
    }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
    res.status(500).send({ mensaje: 'Error al obtener el superhéroe', 
        error: error.message });
    }
}


export async function ObtenerTodosLosSuperheroesController(req, res) {
    try {

            const superheroes = await obtenerTodosLosSuperheroes();
            const superheroesFormateados = renderizarListaSuperheroes(superheroes);
            res.status(200).json(superheroesFormateados);

        } catch (error) {
            res.status(500).send({ mensaje: 'Error al obtener los superhéroes', 
            error: error.message });
        }
    }


export async function buscarSuperheroesPorAtributoController(req, res) {
    try{

        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superhéroes con ese atributo' });
        }

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superhéroes', 
        error: error.message });
    }
}


export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superhéroes mayores de 30 años' });
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superhéroes mayores de 30 años', error: error.message });
    }
}


//Sprint N3 TP - N1
//Obtener todos los superheroes
export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes(superheroes)
        res.status(200).json(superheroesFormateados);

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
        
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superhéroes', 
        error: error.message });
    }
}

//Crear un nuevo Superhéroe
export async function crearNuevoSuperheroeController(req,res) {

    try{
        const data = req.body;
        const superheroe = await crearNuevoSuperheroe (data);

        if(!superheroe) {
            res.status(404).send({mensaje: "Superhéroe no creado"});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);

    }catch (error){
        res.status(500).send({mensaje: 'Error al crear el superhéroe', error: error.message});
    }
}

//Actualizar Superhéroe
export async function actualizarSuperheroeIdController(req,res) {

    try{
        const actualizarShId = await actualizarSuperheroeId (req.params.id);
        
        if(!actualizarShId) return res.status(404).json({mensaje: "Superhéroe con id no encontrado para actualizar"});

        const superheroeFormateado = renderizarSuperheroe(actualizarShId);
        res.status(200).json(superheroeFormateado);

    }catch (error){
        res.status(500).send({mensaje:'Error al actualizar el superhéroe', error: error.message});
    }
}

//Eliminar Superhéroe por Id
export async function eliminarSuperheroeIdController(req,res) {

    try{
        const eliminarShId = await eliminarSuperheroeId(req.params.id);

        if(!eliminarShId) return res.status(505).json({mensaje: "Superheroe con id no encontrado para eliminar"});

        const superheroeFormateado = renderizarSuperheroe(eliminarShId);
        res.status(200).json ( superheroeFormateado);

    }catch (error){
        res.status(500).send({mensaje: 'Error al eliminar el superhéroe', error: error.message});
    }
    
}

//Eliminar Superhéroe por Nombre
export async function eliminarSuperheroeNombreController(req,res) {

    try{
        console.log("req.params.nombre:", req.params.nombre)
        const eliminarShNom = await eliminarSuperheroeNombre (req.params.nombre);

        if(!eliminarShNom) return res.status(404).json({mensaje: "Superheroe con nombre no encontrado para eliminar"});

        const superheroeFormateado = renderizarSuperheroe(eliminarShNom);
        res.status(200).json(superheroeFormateado);

    }catch (error){
        res.status(500).send({mensaje: 'Error al elimnar el superhéroe', error: error.message});
    }    
}