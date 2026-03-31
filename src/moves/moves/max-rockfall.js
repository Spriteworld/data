import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';

export default class MaxRockfall extends Move {
  constructor() {
    super({
      id: 770,
      name: 'max rockfall',
      type: ROCK,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful misty explosion. Doubles power on Misty Terrain.',
    });
  }
}
