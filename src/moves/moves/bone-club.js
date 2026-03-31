import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BoneClub extends Move {
  constructor() {
    super({
      id: 125,
      name: 'bone club',
      type: GROUND,
      category: PHYSICAL,
      power: 65,
      accuracy: 85,
      pp: 20,
      gen: 1,
      description: 'Clubs the foe with a bone. May cause flinching.',
    });
    this.onEffect = flinch(10);
  }
}
