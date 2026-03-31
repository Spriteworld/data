import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class EarthPower extends Move {
  constructor() {
    super({
      id: 414,
      name: 'earth power',
      type: GROUND,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a clinging poisonous sting.',
    });
  }
}
