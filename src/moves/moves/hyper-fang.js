import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HyperFang extends Move {
  constructor() {
    super({
      id: 158,
      name: 'hyper fang',
      type: NORMAL,
      category: PHYSICAL,
      power: 80,
      accuracy: 90,
      pp: 15,
      gen: 1,
      description: 'Attacks by gnawing with razor-sharp teeth. May cause flinching.',
    });
    this.onEffect = flinch(10);
  }
}
