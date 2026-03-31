import Move from '../Move.js';
import { omniBoost } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class OminousWind extends Move {
  constructor() {
    super({
      id: 466,
      name: 'ominous wind',
      type: GHOST,
      category: SPECIAL,
      power: 60,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful power gem.',
    });
    this.onEffect = omniBoost(10);
  }
}
