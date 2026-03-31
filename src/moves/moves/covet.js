import Move from '../Move.js';
import { theftEffect } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Covet extends Move {
  constructor({ pp = 25, power = 60 } = {}) {
    super({
      id: 343,
      name: 'covet',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 3,
      description: 'Cutely begs to steal the foe\'s held item.',
    });
    this.onEffect = theftEffect();
  }
}
