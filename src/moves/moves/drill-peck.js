import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DrillPeck extends Move {
  constructor() {
    super({
      id: 65,
      name: 'drill peck',
      type: FLYING,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'A corkscrewing attack with the beak acting as a drill. High critical-hit ratio.',
    });
  }
}
