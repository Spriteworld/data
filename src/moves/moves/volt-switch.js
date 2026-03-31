import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class VoltSwitch extends Move {
  constructor() {
    super({
      id: 521,
      name: 'volt switch',
      type: ELECTRIC,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful shift gear. Raises Attack and Speed.',
    });
  }
}
