import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ShockWave extends Move {
  constructor() {
    super({
      id: 351,
      name: 'shock wave',
      type: ELECTRIC,
      category: SPECIAL,
      power: 60,
      pp: 20,
      gen: 3,
      description: 'Shoots an electric jolt that always hits the foe.',
    });
  }
}
