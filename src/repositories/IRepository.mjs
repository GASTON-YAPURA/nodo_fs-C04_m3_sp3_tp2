class IRepository {
    obtenerPorId(id) {
        throw new Error("Método 'obtenerPorId()' no implementado.");
    }
    obtenerTodos() {
        throw new Error("Método 'obtenerTodos()' no implementado.");
    }
    buscarPorAtributo(atributo, valor) {
        throw new Error("Método 'buscarPorAtributo()' no implementado.");
    }
    obtenerMayoresDe30() {
        throw new Error("Método 'obtenerMayoresDe30()' no implementado.");
    }

    //Sprint3 - TP1
    obtenerTodos(){
        throw new Error("Método 'obtenerTodos()' no implementado");
    }

    crearSuperHeroe(){
        throw new Error("Método 'crearSuperHeroe()' no implementado");
    }

    actualizarSuperheroe(id,data){
        throw new Error("Método 'actualizarSuperheroe()' no implementado");
    }

    eliminarSuperheroe(id){
        throw new Error("Método 'eliminarSuperheroe()' no implementado");
    }

    eliminarSuperheroeNombre(data){
        throw new Error("Método 'eliminarSuperheroeNombre' no implementado");
    }
    
}

export default IRepository;