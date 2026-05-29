function contarPalabras(texto) {

    let palabras = texto.split(" ");

    return palabras.length;
}

// Ejemplo
console.log(contarPalabras("Hola soy Laura"));