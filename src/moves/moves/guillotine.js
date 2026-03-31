import Move from '../Move.js';
import { ohko } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Guillotine extends Move {
  constructor() {
    super({
      id: 12,
      name: 'guillotine',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 30,
      pp: 5,
      gen: 1,
      description: 'A one-hit KO if it connects. Fails against faster foes.',
    });
    this.onAttack = ohko();
  }
}
