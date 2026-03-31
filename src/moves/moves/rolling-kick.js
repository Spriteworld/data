import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RollingKick extends Move {
  constructor() {
    super({
      id: 27,
      name: 'rolling kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: 60,
      accuracy: 85,
      pp: 15,
      gen: 1,
      description: 'Rapidly spins and kicks the foe. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
