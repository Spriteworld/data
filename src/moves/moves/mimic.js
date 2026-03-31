import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { mimicEffect } from '../effects/index.js';

export default class Mimic extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 102,
      name: 'mimic',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 1,
      description: 'Copies a move used by the foe and uses it for the rest of the battle.',
    });
    this.onEffect = mimicEffect();
  }
}
