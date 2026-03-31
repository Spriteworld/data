import Move from '../Move.js';
import { aromatherapy } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HealBell extends Move {
  constructor() {
    super({
      id: 215,
      name: 'heal bell',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Rings a soothing bell that cures all status conditions in the user\'s party.',
    });
    this.onEffect = aromatherapy();
  }
}
