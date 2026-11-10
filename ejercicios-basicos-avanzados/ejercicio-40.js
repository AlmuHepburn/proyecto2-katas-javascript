/*
Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parámetro.
Haz varios ejemplos y compruébalos.
*/

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
     const posicion = array.indexOf(text);

    if (posicion === -1) {
        console.log("El texto introducido no está incluido en el array.");
        return posicion; 
    } else{
        console.log("La posición del texto es: " + posicion);
        return posicion;
    }
}

findArrayIndex(mainCharacters, 'Anakin');
findArrayIndex(mainCharacters, 'Leia');
findArrayIndex(mainCharacters, 'Yoda');


/*
Usando la función anterior benefíciate de poder conocer el indice del array para crear una función llamada removeItem que, pasándole un array y un texto como parámetros (los mismos parámetros que en el anterior ejercicio), llame a la función anteriormente creada findArrayIndex y obtén el indice para posteriormente usar la función de javascript .splice() para eliminar el elemento del array.
Es decir, tienes que crear una función que elimine elementos del array y retorne el nuevo array sin el elemento, apoyándote en findArrayIndex.

Finalmente retorna el array.

De nuevo haz varios ejemplos para practicar y comprueba que funcionan correctamente.
*/



function removeItem(array, text) {
    const posicion = findArrayIndex(array, text);
    if( posicion !== -1){
    array.splice(posicion, 1);
    console.log("El nuevo array tras haber utilizado la funcion removeItem() con la palabra " + text + " queda de la siguiente forma: " + array);
    }
    return array;
}

removeItem(mainCharacters, 'Rey');
removeItem(mainCharacters, 'Pepito');
removeItem(mainCharacters, 'Leia');
