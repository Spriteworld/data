import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { protectEffect } from '../effects/index.js';

export default class Detect extends Move {
  constructor() {
    super({
      id: 197,
      name: 'detect',
      type: FIGHTING,
      category: STATUS,
      pp: 5,
      gen: 2,
      priority: 3,
      description: 'Evades all attacks for one turn. Fails if used consecutively.',
    });
    this.onEffect = protectEffect();
  }
}
