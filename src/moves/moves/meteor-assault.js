import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MeteorAssault extends Move {
  constructor() {
    super({
      id: 794,
      name: 'meteor assault',
      type: FIGHTING,
      category: PHYSICAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful eerie spell. Reduces the foe\'s last move\'s PP.',
    });
  }
}
