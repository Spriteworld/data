import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SkitterSmack extends Move {
  constructor() {
    super({
      id: 806,
      name: 'skitter smack',
      type: BUG,
      category: PHYSICAL,
      power: 70,
      accuracy: 90,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful headlong rush. Lowers Defense and Sp. Def.',
    });
  }
}
