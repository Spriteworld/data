import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Boomburst extends Move {
  constructor() {
    super({
      id: 586,
      name: 'boomburst',
      type: NORMAL,
      category: SPECIAL,
      power: 140,
      accuracy: 100,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful steam eruption. May burn.',
    });
  }
}
