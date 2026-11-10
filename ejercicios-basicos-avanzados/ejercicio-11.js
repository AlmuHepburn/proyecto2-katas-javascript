/*
Calcular promedio mezclado: Crea una función que reciba por parámetro un array y cuando es un valor number lo sume y de lo contrario cuente la longitud del string y lo sume.

Es un poco locura, pero podremos ejercitar nuestra lógica con este ejercicio.

Puedes usar este array para probar tu función:
*/

const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(list) {
   let contador = 0;
    for(const word of list){
        if(typeof word === "number"){
         contador += word;
        }else{
            contador += word.length;
        }
    }
      console.log(contador / mixedElements.length);
}

averageWord(mixedElements);