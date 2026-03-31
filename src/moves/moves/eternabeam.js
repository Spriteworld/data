import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Eternabeam extends Move {
  constructor() {
    super({
      id: 795,
      name: 'eternabeam',
      type: DRAGON,
      category: SPECIAL,
      power: 160,
      accuracy: 90,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful dire claw. May poison, paralyze, or put to sleep.',
    });
  }
}
