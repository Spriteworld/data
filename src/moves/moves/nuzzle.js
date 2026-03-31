import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Nuzzle extends Move {
  constructor() {
    super({
      id: 609,
      name: 'nuzzle',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 20,
      accuracy: 100,
      pp: 20,
      gen: 6,
    });
  }
}
