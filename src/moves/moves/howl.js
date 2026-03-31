import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Howl extends Move {
  constructor() {
    super({
      id: 336,
      name: 'howl',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 3,
      description: 'Howls to raise the user\'s Attack stat.',
    });
  }
}
