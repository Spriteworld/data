import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BubbleBeam extends Move {
  constructor() {
    super({
      id: 61,
      name: 'bubble beam',
      type: WATER,
      category: SPECIAL,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'A spray of bubbles that may lower the foe\'s Speed.',
    });
  }
}
