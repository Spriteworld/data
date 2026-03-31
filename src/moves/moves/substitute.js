import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { substitute } from '../effects/index.js';

export default class Substitute extends Move {
  constructor() {
    super({
      id: 164,
      name: 'substitute',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 1,
      description: 'Sacrifices 1/4 of max HP to create a substitute that takes hits for the user.',
    });
    this.onEffect = substitute();
  }
}
