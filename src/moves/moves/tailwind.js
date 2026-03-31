import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Tailwind extends Move {
  constructor({ pp = 15 } = {}) {
    super({
      id: 366,
      name: 'tailwind',
      type: FLYING,
      category: STATUS,
      pp: pp,
      gen: 4,
      description: 'Releases a burst of icy air from the user\'s mouth.',
    });
  }
}
