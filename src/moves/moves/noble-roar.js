import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class NobleRoar extends Move {
  constructor() {
    super({
      id: 568,
      name: 'noble roar',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 30,
      gen: 6,
      description: 'Attacks with a powerful disarming voice. Never misses.',
    });
  }
}
