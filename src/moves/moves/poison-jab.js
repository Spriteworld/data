import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PoisonJab extends Move {
  constructor() {
    super({
      id: 398,
      name: 'poison jab',
      type: POISON,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks with blades of compressed air that never miss. Two hits.',
    });
  }
}
