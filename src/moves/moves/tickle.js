import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Tickle extends Move {
  constructor() {
    super({
      id: 321,
      name: 'tickle',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Tickles the foe into lowering both its Attack and Defense.',
    });
  }
}
