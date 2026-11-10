/*
Buscador de nombres: Crea una función que reciba por parámetro un array y el valor que desea comprobar que existe dentro de dicho array. Esta función comprueba si existe el elemento, y en caso de que exista nos devuelve un true y la posición de dicho elemento y por la contra un false.

Puedes usar este array para probar tu función:
*/

const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, name) {
  if(nameList.includes(name)){
    console.log(nameList.includes(name) + " " + nameList.indexOf(name));
  }else{
    console.log(nameList.includes(name));
  }
 }


nameFinder(names, 'Peggy');
nameFinder(names, 'MariCarmen'); 
nameFinder(names, 'Clint');
nameFinder(names, 'Marc');
nameFinder(names, 'Javi');


