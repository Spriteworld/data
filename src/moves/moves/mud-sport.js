import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MudSport extends Move {
  constructor() {
    super({
      id: 300,
      name: 'mud sport',
      type: GROUND,
      category: STATUS,
      pp: 15,
      gen: 3,
      description: 'Kicks up mud to weaken Electric-type moves for both sides.',
    });
  }
}
