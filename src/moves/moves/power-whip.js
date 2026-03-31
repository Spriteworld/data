import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PowerWhip extends Move {
  constructor() {
    super({
      id: 438,
      name: 'power whip',
      type: GRASS,
      category: PHYSICAL,
      power: 120,
      accuracy: 85,
      pp: 10,
      gen: 4,
      description: 'Causes the target to fall asleep while also lowering its Sp. Def.',
    });
  }
}
