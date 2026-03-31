import Move from '../Move.js';
import { healHp } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SoftBoiled extends Move {
  constructor() {
    super({
      id: 135,
      name: 'soft-boiled',
      type: NORMAL,
      category:   STATUS,
      pp:         10,
      gen:        1,
      selfTarget: true,
      description: 'Relaxes to restore up to half of the user\'s max HP.',
    });
    this.onEffect = healHp(0.5);
  }
}
