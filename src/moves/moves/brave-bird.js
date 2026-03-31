import Move from '../Move.js';
import { recoil } from '../effects/index.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BraveBird extends Move {
  constructor() {
    super({
      id: 413,
      name: 'brave bird',
      type: FLYING,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'A powerful Grass-type attack that may lower the foe\'s Sp. Def.',
    });
    this.onEffect = recoil(1 / 3);
  }
}
