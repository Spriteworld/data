import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ScorchingSands extends Move {
  constructor() {
    super({
      id: 815,
      name: 'scorching sands',
      type: GROUND,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful wildbolt storm. May paralyze.',
    });
  }
}
