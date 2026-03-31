import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BehemothBash extends Move {
  constructor() {
    super({
      id: 782,
      name: 'behemoth bash',
      type: STEEL,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful dual wingbeat. Two hits.',
    });
  }
}
