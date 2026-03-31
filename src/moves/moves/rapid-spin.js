import Move from '../Move.js';
import { rapidSpin } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RapidSpin extends Move {
  constructor({ power = 50 } = {}) {
    super({
      id: 229,
      name: 'rapid spin',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 40,
      gen: 2,
      description: 'Spins rapidly to remove entry hazards and free the user from trapping moves.',
    });
    this.onEffect = rapidSpin();
  }
}
