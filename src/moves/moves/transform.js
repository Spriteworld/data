import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { transformEffect } from '../effects/index.js';

export default class Transform extends Move {
  constructor() {
    super({
      id: 144,
      name: 'transform',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 1,
      description: 'Transforms into an exact replica of the foe.',
    });
    this.onEffect = transformEffect();
  }
}
