import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Brine extends Move {
  constructor() {
    super({
      id: 362,
      name: 'brine',
      type: WATER,
      category: SPECIAL,
      power: 65,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with brine if the foe has half or less HP. Doubles power in that case.',
    });
  }
}
