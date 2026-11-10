/*Dada una lista de canciones, clasifícalas en un objeto donde las claves sean los géneros y los valores sean arrays de canciones de ese género.

Utiliza bucles para estructurar este objeto e imprime el resultado por consola.
*/

const tracks = [
  { title: "Enter Sandman", genre: "Metal" },
  { title: "Back in Black", genre: "Rock" },
  { title: "Bohemian Rhapsody", genre: "Rock" },
  { title: "Blinding Lights", genre: "Pop" },
  { title: "Old Town Road", genre: "Country" },
  { title: "Smells Like Teen Spirit", genre: "Grunge" },
  { title: "Bad Guy", genre: "Pop" },
  { title: "Thunderstruck", genre: "Rock" },
  { title: "Hotel California", genre: "Rock" },
  { title: "Stairway to Heaven", genre: "Rock" },
];

const canciones = {
  generoMetal: [],
  generoRock: [],
  generoPop: [],
  generoCountry: [],
  generoGrunge: [],
};

for (const track of tracks) {
  switch (track.genre) {
    case "Metal":
      canciones.generoMetal.push(track.title);
      break;
    case "Rock":
      canciones.generoRock.push(track.title);
      break;
    case "Pop":
      canciones.generoPop.push(track.title);
      break;
    case "Country":
      canciones.generoCountry.push(track.title);
      break;
    default:
      canciones.generoGrunge.push(track.title);
  }
}
console.log(canciones);
