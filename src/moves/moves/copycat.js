import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Copycat extends Move {
  constructor() {
    super({
      id: 383,
      name: 'copycat',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Attacks with an icy body slam. May leave the foe frozen.',
    });
  }
}
