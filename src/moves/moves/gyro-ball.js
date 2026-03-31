import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GyroBall extends Move {
  constructor() {
    super({
      id: 360,
      name: 'gyro ball',
      type: STEEL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Damages the foe by releasing intense electricity from the user\'s body.',
    });
  }
}
