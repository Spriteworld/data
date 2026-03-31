import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HydroCannon extends Move {
  constructor() {
    super({
      id: 308,
      name: 'hydro cannon',
      type: WATER,
      category: SPECIAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 3,
      description: 'Blasts the foe with a powerful shot of water. The user must rest on the next turn.',
    });
  }
}
