import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SteelBeam extends Move {
  constructor() {
    super({
      id: 796,
      name: 'steel beam',
      type: STEEL,
      category: SPECIAL,
      power: 140,
      accuracy: 95,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful psyshield bash. Raises the user\'s Defense.',
    });
  }
}
