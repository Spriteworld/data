import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Ember extends Move {
  constructor() {
    super({
      id: 52,
      name: 'ember',
      type: FIRE,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'Shoots a small flame. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
