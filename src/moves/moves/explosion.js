import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { selfDestruct } from '../effects/index.js';
import { selfDestructAttack } from '../overrides/index.js';

export default class Explosion extends Move {
  constructor({ power = 250 } = {}) {
    super({
      id: 153,
      name: 'explosion',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 5,
      gen: 1,
      description: 'Explodes with tremendous force. Damages all Pokémon nearby. The user faints.',
    });
    this.onAttack = selfDestructAttack().bind(this);
    this.onEffect = selfDestruct();
  }
}
