function pedirDireccion(pregunta){
    let resultado = prompt(pregunta);
    if (resultado.toLowerCase() == "izquierda") return "I";
    if (resultado.toLowerCase() == "derecha") return "D";
    throw new Error("Direccion invalida: " + resultado);
}

function mirar() {
    if (pedirDireccion("i") == "I"){ return " una  casa";

    }else {
        return "dos osos furiosos";
    }
}
try{
    console.log("Tu ves", mirar());
}catch(error) {
    console.log("Algo incorrecto sucedio: " + error);
}