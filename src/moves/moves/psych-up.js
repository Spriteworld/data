import Move from '../Move.js';
import { psychUp } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PsychUp extends Move {
  constructor() {
    super({
      id: 244,
      name: 'psych up',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'Copies all of the foe\'s current stat changes.',
    });
    this.onEffect = psychUp();
  }
}
