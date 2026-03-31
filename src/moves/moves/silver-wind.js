import Move from '../Move.js';
import { omniBoost } from '../effects/index.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SilverWind extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 318,
      name: 'silver wind',
      type: BUG,
      category: category,
      power: 60,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Attacks by scattering powdery silver scales. May raise all of the user\'s stats.',
    });
    this.onEffect = omniBoost(10);
  }
}
