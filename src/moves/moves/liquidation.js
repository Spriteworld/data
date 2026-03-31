import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Liquidation extends Move {
  constructor() {
    super({
      id: 710,
      name: 'liquidation',
      type: WATER,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
