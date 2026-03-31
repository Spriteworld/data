import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FeatherDance extends Move {
  constructor() {
    super({
      id: 297,
      name: 'feather dance',
      type: FLYING,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Covers the foe with a flurry of down to sharply lower its Attack.',
    });
  }
}
