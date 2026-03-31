import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Overdrive extends Move {
  constructor() {
    super({
      id: 786,
      name: 'overdrive',
      type: ELECTRIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful surging strikes. Three hits, always critical.',
    });
  }
}
