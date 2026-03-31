import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Absorb extends Move {
  constructor({ pp = 25 } = {}) {
    super({
      id: 71,
      name: 'absorb',
      type: GRASS,
      category: SPECIAL,
      power: 20,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'An attack that absorbs half the damage inflicted on the foe.',
    });
    this.onEffect = drain(0.5);
  }
}
