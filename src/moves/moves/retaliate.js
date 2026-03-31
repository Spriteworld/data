import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Retaliate extends Move {
  constructor() {
    super({
      id: 514,
      name: 'retaliate',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful clanging scales.',
    });
  }
}
