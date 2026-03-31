import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Roost extends Move {
  constructor() {
    super({
      id: 355,
      name: 'roost',
      type: FLYING,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'A Psychic-type punch that may cause the foe to flinch.',
    });
  }
}
