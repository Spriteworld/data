import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SpiritBreak extends Move {
  constructor() {
    super({
      id: 789,
      name: 'spirit break',
      type: FAIRY,
      category: PHYSICAL,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful freezing glare. May freeze the foe.',
    });
  }
}
