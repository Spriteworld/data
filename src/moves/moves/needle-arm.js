import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class NeedleArm extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 302,
      name: 'needle arm',
      type: GRASS,
      category: category,
      power: 60,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Attacks with a sharp, thorny arm. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
