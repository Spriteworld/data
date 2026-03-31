import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Electrify extends Move {
  constructor() {
    super({
      id: 582,
      name: 'electrify',
      type: ELECTRIC,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful king\'s shield. Lowers the attacker\'s Attack.',
    });
  }
}
