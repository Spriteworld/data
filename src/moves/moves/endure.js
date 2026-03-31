import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { endureEffect } from '../effects/index.js';

export default class Endure extends Move {
  constructor() {
    super({
      id: 203,
      name: 'endure',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 2,
      priority: 3,
      description: 'Braces itself so that an incoming hit will leave at least 1 HP. May fail if repeated.',
    });
    this.onEffect = endureEffect();
  }
}
