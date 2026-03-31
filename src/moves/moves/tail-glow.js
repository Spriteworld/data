import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TailGlow extends Move {
  constructor() {
    super({
      id: 294,
      name: 'tail glow',
      type: BUG,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Glows with a mysterious light to sharply boost the user\'s Sp. Atk.',
    });
  }
}
