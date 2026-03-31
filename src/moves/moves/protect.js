import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { protectEffect } from '../effects/index.js';

export default class Protect extends Move {
  constructor() {
    super({
      id: 182,
      name: 'protect',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 2,
      priority: 3,
      description: 'Protects the user from all attacks for one turn. May fail if used consecutively.',
    });
    this.onEffect = protectEffect();
  }
}
