import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CottonSpore extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 178,
      name: 'cotton spore',
      type: GRASS,
      category: STATUS,
      accuracy: accuracy,
      pp: 40,
      gen: 2,
      description: 'Covers the foe with soft cotton to sharply lower its Speed.',
    });
  }
}
