import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThunderousKick extends Move {
  constructor() {
    super({
      id: 823,
      name: 'thunderous kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful lumina crash. Sharply lowers Sp. Def.',
    });
  }
}
