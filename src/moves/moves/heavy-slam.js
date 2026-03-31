import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HeavySlam extends Move {
  constructor() {
    super({
      id: 484,
      name: 'heavy slam',
      type: STEEL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful head smash.',
    });
  }
}
