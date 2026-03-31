import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Steamroller extends Move {
  constructor() {
    super({
      id: 537,
      name: 'steamroller',
      type: BUG,
      category: PHYSICAL,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful flame burst.',
    });
  }
}
