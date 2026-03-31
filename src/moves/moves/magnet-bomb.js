import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MagnetBomb extends Move {
  constructor() {
    super({
      id: 443,
      name: 'magnet bomb',
      type: STEEL,
      category: PHYSICAL,
      power: 60,
      pp: 20,
      gen: 4,
      description: 'Attacks with a powerful ancient power that may raise all stats.',
    });
  }
}
