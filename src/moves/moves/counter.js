import Move from '../Move.js';
import { counter } from '../overrides/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Counter extends Move {
  constructor() {
    super({
      id: 68,
      name: 'counter',
      type: FIGHTING,
      category: PHYSICAL,
      accuracy: 100,
      pp: 20,
      gen: 1,
      priority: -5,
      description: 'Returns a physical hit with twice the power of the received attack.',
    });
    this.onAttack = counter();
  }
}
