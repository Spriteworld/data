import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class KarateChop extends Move {
  constructor({ type = FIGHTING } = {}) {
    super({
      id: 2,
      name: 'karate chop',
      type: type,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'A sharp chop. High critical-hit ratio.',
    });
  }
}
