import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MegaKick extends Move {
  constructor() {
    super({
      id: 25,
      name: 'mega kick',
      type: NORMAL,
      category: PHYSICAL,
      power: 120,
      accuracy: 75,
      pp: 5,
      gen: 1,
      description: 'An extremely powerful kick with immense force.',
    });
  }
}
