import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Snore extends Move {
  constructor({ power = 50, category = SPECIAL } = {}) {
    super({
      id: 173,
      name: 'snore',
      type: NORMAL,
      category: category,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Can only be used while the user is asleep. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
