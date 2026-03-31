import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Peck extends Move {
  constructor() {
    super({
      id: 64,
      name: 'peck',
      type: FLYING,
      category: PHYSICAL,
      power: 35,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Attacks the foe with a pointed beak or horn.',
    });
  }
}
