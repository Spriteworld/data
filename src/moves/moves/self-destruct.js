import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { selfDestruct } from '../effects/index.js';
import { selfDestructAttack } from '../overrides/index.js';

export default class SelfDestruct extends Move {
  constructor({ power = 200 } = {}) {
    super({
      id: 120,
      name: 'self-destruct',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 5,
      gen: 1,
      description: 'Blows itself up to inflict severe damage on everything nearby. The user faints.',
    });
    this.onAttack = selfDestructAttack().bind(this);
    this.onEffect = selfDestruct();
  }
}
