import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class StunSpore extends Move {
  constructor() {
    super({
      id: 78,
      name: 'stun spore',
      type: GRASS,
      category: CATEGORY_STATUS,
      accuracy: 75,
      pp: 30,
      gen: 1,
      description: 'Scatters a paralyzing powder to paralyze the foe.',
    });
    this.onEffect = primaryStatus(STATUS.PARALYZE);
  }
}
