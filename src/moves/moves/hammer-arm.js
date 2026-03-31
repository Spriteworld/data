import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HammerArm extends Move {
  constructor() {
    super({
      id: 359,
      name: 'hammer arm',
      type: FIGHTING,
      category: PHYSICAL,
      power: 100,
      accuracy: 90,
      pp: 10,
      gen: 4,
      description: 'A Dark-type attack where the user feigns weakness to lower the foe\'s guard.',
    });
  }
}
