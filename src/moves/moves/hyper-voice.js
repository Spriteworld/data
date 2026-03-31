import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HyperVoice extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 304,
      name: 'hyper voice',
      type: NORMAL,
      category: category,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Attacks with a tremendous echoing shout.',
    });
  }
}
