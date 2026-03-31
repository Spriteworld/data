import Move from '../Move.js';
import { trapNoEscape } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MeanLook extends Move {
  constructor() {
    super({
      id: 212,
      name: 'mean look',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Pins the foe with a menacing look, preventing it from fleeing or switching.',
    });
    this.onEffect = trapNoEscape('Mean Look');
  }
}
