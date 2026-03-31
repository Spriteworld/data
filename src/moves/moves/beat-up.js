import Move from '../Move.js';
import { beatUp } from '../overrides/index.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BeatUp extends Move {
  constructor({ power = null, category = PHYSICAL } = {}) {
    super({
      id: 251,
      name: 'beat up',
      type: DARK,
      category: category,
      accuracy: 100,
      pp: 10,
      gen: 2,
      description: 'Calls every non-fainted party member to join in attacking the foe.',
    });
    this.onAttack = beatUp();
  }
}
