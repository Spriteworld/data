import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RazorShell extends Move {
  constructor() {
    super({
      id: 534,
      name: 'razor shell',
      type: WATER,
      category: PHYSICAL,
      power: 75,
      accuracy: 95,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful magic room. Disables held items for 5 turns.',
    });
  }
}
