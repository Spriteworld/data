import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MegaDrain extends Move {
  constructor({ pp = 15 } = {}) {
    super({
      id: 72,
      name: 'mega drain',
      type: GRASS,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'A draining attack that absorbs half the damage dealt.',
    });
    this.onEffect = drain(0.5);
  }
}
