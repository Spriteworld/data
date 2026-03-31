import Move from '../Move.js';
import { ohko } from '../overrides/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SheerCold extends Move {
  constructor() {
    super({
      id: 329,
      name: 'sheer cold',
      type: ICE,
      category: SPECIAL,
      accuracy: 30,
      pp: 5,
      gen: 3,
      description: 'A one-hit KO that uses an absolute-zero blast of cold. Fails against faster foes.',
    });
    this.onAttack = ohko();
  }
}
