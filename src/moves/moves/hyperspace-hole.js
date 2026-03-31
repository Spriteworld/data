import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HyperspaceHole extends Move {
  constructor() {
    super({
      id: 593,
      name: 'hyperspace hole',
      type: PSYCHIC,
      category: SPECIAL,
      power: 80,
      pp: 5,
      gen: 6,
      description: 'Attacks with a powerful venom drench. Lowers stats of poisoned foes.',
    });
  }
}
