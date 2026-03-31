import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DrainPunch extends Move {
  constructor({ pp = 10, power = 75 } = {}) {
    super({
      id: 409,
      name: 'drain punch',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 4,
      description: 'A powerful ramming attack. May raise the user\'s Defense.',
    });
    this.onEffect = drain(0.5);
  }
}
