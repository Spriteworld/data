import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { sketchEffect } from '../effects/index.js';

export default class Sketch extends Move {
  constructor() {
    super({
      id: 166,
      name: 'sketch',
      type: NORMAL,
      category: STATUS,
      pp: 1,
      gen: 2,
      description: 'Copies the foe\'s last used move permanently, replacing Sketch.',
    });
    this.onEffect = sketchEffect();
  }
}
