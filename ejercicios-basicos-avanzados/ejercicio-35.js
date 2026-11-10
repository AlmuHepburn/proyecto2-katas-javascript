/*Desarrolla una función que busque en un array de objetos representando mutantes si existe alguno con un poder específico y retorne un mensaje indicando si fue encontrado o no.

Considera el caso de múltiples mutantes con el mismo poder.
*/

const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let encontrado = false;
    let contador = 0;
    for (const mutant of mutants) {
        if(power === mutant.power){
         encontrado = true;
         contador ++;
        }
    }

    if(encontrado){
        console.log("Mutante encontrado. Cantidad de mutantes con el mismo poder: " + contador);
    }else{
        console.log("Mutante no encontrado.");
    }
}

findMutantByPower(mutants, 'steel skin');
findMutantByPower(mutants, 'invisible');
findMutantByPower(mutants, 'Ultra Stronger');
findMutantByPower(mutants, 'telepathy');
