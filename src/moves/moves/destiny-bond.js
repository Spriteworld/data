import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { destinyBond } from '../effects/index.js';

export default class DestinyBond extends Move {
  constructor() {
    super({
      id: 194,
      name: 'destiny bond',
      type: GHOST,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'If the user faints after using this, the attacker that caused it faints too.',
    });
    this.onEffect = destinyBond();
  }
}
