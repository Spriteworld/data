import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SolarBlade extends Move {
  constructor() {
    super({
      id: 669,
      name: 'solar blade',
      type: GRASS,
      category: PHYSICAL,
      power: 125,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
