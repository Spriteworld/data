import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class KingsShield extends Move {
  constructor() {
    super({
      id: 588,
      name: "king's shield",
      type: STEEL,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful water shuriken. Hits 2–5 times.',
    });
  }
}
