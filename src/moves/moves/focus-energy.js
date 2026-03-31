import Move from '../Move.js';
import { focusEnergy } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FocusEnergy extends Move {
  constructor() {
    super({
      id: 116,
      name: 'focus energy',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Takes deep breaths to focus energy and raise the critical-hit ratio.',
    });
    this.onEffect = focusEnergy();
  }
}
