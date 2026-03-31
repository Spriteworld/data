import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { conversion2Effect } from '../effects/index.js';

export default class Conversion2 extends Move {
  constructor() {
    super({
      id: 176,
      name: 'conversion 2',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 2,
      description: 'Changes the user\'s type to resist the last attack received.',
    });
    this.onEffect = conversion2Effect();
  }
}
