import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Electroweb extends Move {
  constructor() {
    super({
      id: 527,
      name: 'electroweb',
      type: ELECTRIC,
      category: SPECIAL,
      power: 55,
      accuracy: 95,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful echoed voice.',
    });
  }
}
