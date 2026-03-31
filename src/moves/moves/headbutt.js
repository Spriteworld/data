import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Headbutt extends Move {
  constructor() {
    super({
      id: 29,
      name: 'headbutt',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Charges with a headbutt. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
