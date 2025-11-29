import SuperHeroRepository from '../repositories/SuperHeroRepository.mjs';

export async function obtenerSuperheroePorId() {
    return await SuperHeroRepository.obtenerSuperheroePorId(id);
}

export async function obtenerTodosLosSuperheroes() {
    return await SuperHeroRepository.obtenerTodos();
}

export async function buscarSuperheroesPorAtributo (atributo, valor) {
    return await SuperHeroRepository.buscarPorAtributo(atributo, valor);
}

export async function obtenerSuperheroesMayoresDe30() {
    return await SuperHeroRepository.obtenerMayoresDe30();
}

//Sprint3 - TP1
export async function obtenerTodosLosSuperheroes(){
    return await SuperHeroRepository.obtenerTodos();   
}

export async function crearNuevoSuperHeroe(data){
    return await SuperHeroRepository.crearSuperHeroe(data);
}

export async function actualizarSuperheroeId(id,data){
    return await SuperHeroRepository.actualizarSuperheroe(id,data);
}

export async function eliminarSuperheroeId(id){
    return await SuperHeroRepository.eliminarSuperheroeId(id);
}

export async function eliminarSuperheroeNombre(nombre){
    return await SuperHeroRepository.eliminarSuperheroeNombre(nombre);
}