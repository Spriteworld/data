import Move from '../Move.js';
import { ohko } from '../overrides/index.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Fissure extends Move {
  constructor() {
    super({
      id: 90,
      name: 'fissure',
      type: GROUND,
      category: PHYSICAL,
      accuracy: 30,
      pp: 5,
      gen: 1,
      description: 'A one-hit KO. The foe faints if it falls into the fissure.',
    });
    this.onAttack = ohko();
  }
}
