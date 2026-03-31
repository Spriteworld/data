import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PowerUpPunch extends Move {
  constructor() {
    super({
      id: 612,
      name: 'power-up punch',
      type: FIGHTING,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 6,
    });
  }
}
