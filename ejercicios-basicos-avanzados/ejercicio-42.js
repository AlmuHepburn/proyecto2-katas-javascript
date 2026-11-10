/*
Crea una función llamada swap que reciba un array y dos parametros que sean indices del array.

La función deberá intercambiar la posición de los valores de los indices que hayamos enviado como parametro. Es decir, intercambiar el lugar de un elemento por otro dentro del array.

Retorna el array resultante.
*/

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function intercambioPosiciones(array, posicion1, posicion2){
   let posicionTemporal = array[posicion1];

    array[posicion1] = array[posicion2];
    array[posicion2] = posicionTemporal;

    console.log(array);

  
}

intercambioPosiciones(fantasticFour, 1, 3);

