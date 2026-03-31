import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ThunderShock extends Move {
  constructor() {
    super({
      id: 84,
      name: 'thunder shock',
      type: ELECTRIC,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Delivers a small electric shock. May paralyze the foe.',
    });
  }
}
