import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GigaImpact extends Move {
  constructor() {
    super({
      id: 416,
      name: 'giga impact',
      type: NORMAL,
      category: PHYSICAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful Fire-type punch. May inflict a burn.',
    });
  }
}
