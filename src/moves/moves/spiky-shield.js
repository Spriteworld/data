import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SpikyShield extends Move {
  constructor() {
    super({
      id: 596,
      name: 'spiky shield',
      type: GRASS,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful magnetic flux.',
    });
  }
}
