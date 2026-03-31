import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Entrainment extends Move {
  constructor() {
    super({
      id: 494,
      name: 'entrainment',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful blue flare.',
    });
  }
}
