import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SearingShot extends Move {
  constructor() {
    super({
      id: 545,
      name: 'searing shot',
      type: FIRE,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful coil. Raises Attack, Defense, and Accuracy.',
    });
  }
}
