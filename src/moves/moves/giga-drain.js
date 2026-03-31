import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GigaDrain extends Move {
  constructor({ pp = 10, power = 75 } = {}) {
    super({
      id: 202,
      name: 'giga drain',
      type: GRASS,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 2,
      description: 'A draining attack that restores half the damage inflicted.',
    });
    this.onEffect = drain(0.5);
  }
}
