import Move from '../Move.js';
import { chargeEffect } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Charge extends Move {
  constructor() {
    super({
      id: 268,
      name: 'charge',
      type: ELECTRIC,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Charges electric energy for the next Electric attack. Boosts Sp. Def.',
    });
    this.onEffect = chargeEffect();
  }
}
