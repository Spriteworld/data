import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AirSlash extends Move {
  constructor({ pp = 15 } = {}) {
    super({
      id: 403,
      name: 'air slash',
      type: FLYING,
      category: SPECIAL,
      power: 75,
      accuracy: 95,
      pp: pp,
      gen: 4,
      description: 'Rampages at the foe with a powerful charge attack.',
    });
  }
}
