import { STATS } from '../../index';

export function calcEscape(playerPokemon, wildPokemon, attempts=1) {
  let speedPlayer = playerPokemon.getBaseStats()[STATS.SPEED];
  let speedWild = wildPokemon.getBaseStats()[STATS.SPEED];

  let p1 = (speedPlayer * 128) / speedWild;
  let p2 = p1 + 30 * attempts;
  let p3 = p2 % 256;

  //generate a random number between 0 and 255
  let random = Math.floor(Math.random() * 256);
  console.log('escape check', p1, p2, p3, random, random < p3, attempts);
  //if the random number is less than p3, the escape is successful
  return random < p3;
}
