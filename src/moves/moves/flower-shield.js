import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FlowerShield extends Move {
  constructor() {
    super({
      id: 579,
      name: 'flower shield',
      type: FAIRY,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful moonblast. May lower Sp. Atk.',
    });
  }
}
