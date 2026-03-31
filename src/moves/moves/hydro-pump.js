import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HydroPump extends Move {
  constructor({ power = 110 } = {}) {
    super({
      id: 56,
      name: 'hydro pump',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: 80,
      pp: 5,
      gen: 1,
      description: 'Blasts the foe with a powerful torrent of water.',
    });
  }
}
