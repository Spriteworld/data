import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ContinentalCrush extends Move {
  constructor() {
    super({
      id: 633,
      name: 'continental crush',
      type: ROCK,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
