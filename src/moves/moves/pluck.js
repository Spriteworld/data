import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Pluck extends Move {
  constructor() {
    super({
      id: 365,
      name: 'pluck',
      type: FLYING,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'The user attacks while simultaneously raising its own Sp. Def.',
    });
  }
}
