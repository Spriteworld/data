import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';

export default class MaxGeyser extends Move {
  constructor() {
    super({
      id: 765,
      name: 'max geyser',
      type: WATER,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful expanding force. Boosts power on Psychic Terrain.',
    });
  }
}
