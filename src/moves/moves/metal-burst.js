import Move from '../Move.js';
import { metalBurst } from '../overrides/index.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MetalBurst extends Move {
  constructor() {
    super({
      id: 368,
      name: 'metal burst',
      type: STEEL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 10,
      gen: 4,
      priority: -5,
      description: 'A tackle attack that may leave the foe confused.',
    });
    this.onAttack = metalBurst();
  }
}
