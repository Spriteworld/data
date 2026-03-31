import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Chatter extends Move {
  constructor({ power = 65 } = {}) {
    super({
      id: 448,
      name: 'chatter',
      type: FLYING,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks with a powerful aura that hits all adjacent foes.',
    });
  }
}
