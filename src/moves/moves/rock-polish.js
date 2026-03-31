import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class RockPolish extends Move {
  constructor() {
    super({
      id: 397,
      name: 'rock polish',
      type: ROCK,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Blasts the foe with a powerful Dragon-type energy.',
    });
  }
}
