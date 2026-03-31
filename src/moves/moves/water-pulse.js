import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WaterPulse extends Move {
  constructor() {
    super({
      id: 352,
      name: 'water pulse',
      type: WATER,
      category: SPECIAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Attacks with a pulsing blast of water. May cause confusion.',
    });
  }
}
