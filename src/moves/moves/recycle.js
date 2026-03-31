import Move from '../Move.js';
import { recycleEffect } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Recycle extends Move {
  constructor() {
    super({
      id: 278,
      name: 'recycle',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Recovers and reuses a held item that was previously consumed.',
    });
    this.onEffect = recycleEffect();
  }
}
