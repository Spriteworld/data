import Move from '../Move.js';
import { omniBoost } from '../effects/index.js';
import { ROCK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AncientPower extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 246,
      name: 'ancient power',
      type: ROCK,
      category: category,
      power: 60,
      accuracy: 100,
      pp: 5,
      gen: 2,
      description: 'Channels prehistoric power. May raise all of the user\'s stats.',
    });
    this.onEffect = omniBoost(10);
  }
}
