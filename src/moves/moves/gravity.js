import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Gravity extends Move {
  constructor() {
    super({
      id: 356,
      name: 'gravity',
      type: PSYCHIC,
      category: STATUS,
      pp: 5,
      gen: 4,
      description: 'Wears the foe down with an insistent focus. Raises the user\'s Sp. Atk.',
    });
  }
}
