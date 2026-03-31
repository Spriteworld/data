import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SteelRoller extends Move {
  constructor() {
    super({
      id: 798,
      name: 'steel roller',
      type: STEEL,
      category: PHYSICAL,
      power: 130,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful stone axe. Sets up Stealth Rock.',
    });
  }
}
