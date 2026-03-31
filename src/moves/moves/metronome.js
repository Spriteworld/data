import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Metronome extends Move {
  constructor() {
    super({
      id: 118,
      name: 'metronome',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 1,
      description: 'Randomly mimics any move in existence.',
    });
  }
}
