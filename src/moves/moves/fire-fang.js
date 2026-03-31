import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FireFang extends Move {
  constructor() {
    super({
      id: 424,
      name: 'fire fang',
      type: FIRE,
      category: PHYSICAL,
      power: 65,
      accuracy: 95,
      pp: 15,
      gen: 4,
      description: 'A powerful Water-type attack that may lower Sp. Def.',
    });
  }
}
