import Move from '../Move.js';
import { healHp } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SlackOff extends Move {
  constructor() {
    super({
      id: 303,
      name: 'slack off',
      type: NORMAL,
      category:   STATUS,
      pp:         10,
      gen:        3,
      selfTarget: true,
      description: 'Slacks off to restore up to half of the user\'s max HP.',
    });
    this.onEffect = healHp(0.5);
  }
}
