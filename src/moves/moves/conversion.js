import Move from '../Move.js';
import { conversion } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Conversion extends Move {
  constructor() {
    super({
      id: 160,
      name: 'conversion',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Changes the user\'s type to match one of its own moves.',
    });
    this.onEffect = conversion();
  }
}
