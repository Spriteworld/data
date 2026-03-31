import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Punishment extends Move {
  constructor() {
    super({
      id: 386,
      name: 'punishment',
      type: DARK,
      category: PHYSICAL,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Concentrates to use a powerful psychic ability that halves HP.',
    });
  }
}
