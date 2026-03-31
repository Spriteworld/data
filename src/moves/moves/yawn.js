import Move from '../Move.js';
import { yawn } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Yawn extends Move {
  constructor() {
    super({
      id: 281,
      name: 'yawn',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Makes the foe yawn, causing it to fall asleep on the following turn.',
    });
    this.onEffect = yawn();
  }
}
