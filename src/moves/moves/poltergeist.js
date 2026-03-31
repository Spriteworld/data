import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Poltergeist extends Move {
  constructor() {
    super({
      id: 809,
      name: 'poltergeist',
      type: GHOST,
      category: PHYSICAL,
      power: 110,
      accuracy: 90,
      pp: 5,
      gen: 8,
      description: "Attacks with a powerful bitter malice. Lowers the foe\'s Attack.",
    });
  }
}
