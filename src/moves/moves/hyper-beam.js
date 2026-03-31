import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HyperBeam extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 63,
      name: 'hyper beam',
      type: NORMAL,
      category: category,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 1,
      description: 'An extremely powerful attack that requires rest on the next turn.',
    });
  }
}
