import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FieryWrath extends Move {
  constructor() {
    super({
      id: 822,
      name: 'fiery wrath',
      type: DARK,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful last respects. Power rises for each fainted ally.',
    });
  }
}
