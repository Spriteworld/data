import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BehemothBlade extends Move {
  constructor() {
    super({
      id: 781,
      name: 'behemoth blade',
      type: STEEL,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful triple axel. Three hits of increasing power.',
    });
  }
}
