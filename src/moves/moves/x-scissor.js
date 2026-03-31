import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class XScissor extends Move {
  constructor() {
    super({
      id: 404,
      name: 'x-scissor',
      type: BUG,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks the foe with a powerful rock-type headbutt.',
    });
  }
}
