import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }

    async obtenerTodos() {
        return await SuperHero.find({});
    }   

    async buscarPorAtributo(atributo, valor) {
        const superheroes = SuperHeroRepository.obtenerTodos();
        return superheroes.filter(hero => 
            String(hero[atributo]).toLowerCase().includes(String(valor).toLowerCase())
    );
    }

    async obtenerMayoresDe30() {
        const superheroes = await SuperHeroRepository.obtenerTodos();
         return superheroes.filter(hero =>
            hero.edad > 30 && hero.planetaOrigen === 'Tierra' && hero.poderes.length > 2
        );
    }

    //Sprint3 - TP1
    ////Sprint3 - TP1
    async obtenerTodos() {
        return await SuperHero.find({});
    }

    async crearSuperHeroe(data){
        return await SuperHero.create(data);
    }

    async actualizarSuperheroe(id,data){
        return await SuperHero.findByIdAndUpdate(id,data, {new:true});
    }

    async eliminarSuperheroe(id){
        return await SuperHero.findByIdAndDelete(id);
    }

    async eliminarSuperheroeNombre(nombre){
        return await SuperHero.findByIdAndDelete({nombreSuperheroe: nombre});
    }
}

export default new SuperHeroRepository();
