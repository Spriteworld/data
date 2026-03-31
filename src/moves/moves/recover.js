import Move from '../Move.js';
import { healHp } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Recover extends Move {
  constructor({ pp = 10 } = {}) {
    super({
      id: 105,
      name: 'recover',
      type: NORMAL,
      category:   STATUS,
      pp:         pp,
      gen:        1,
      selfTarget: true,
      description: 'Relaxes and heals, restoring up to half of the user\'s max HP.',
    });
    this.onEffect = healHp(0.5);
  }
}
