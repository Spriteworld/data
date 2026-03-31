import Move from '../Move.js';
import { present } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Present extends Move {
  constructor() {
    super({
      id: 217,
      name: 'present',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 90,
      pp: 15,
      gen: 2,
      description: 'Gives the foe a gift that may heal or hurt it — or lower its Attack.',
    });
    this.onAttack = present().bind(this);
  }
}
