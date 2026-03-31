import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ShadowForce extends Move {
  constructor() {
    super({
      id: 467,
      name: 'shadow force',
      type: GHOST,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful Nasty Plot. Sharply raises Sp. Atk.',
    });
  }
}
