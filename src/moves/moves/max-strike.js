import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';

export default class MaxStrike extends Move {
  constructor() {
    super({
      id: 760,
      name: 'max strike',
      type: NORMAL,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful obstruct. Sharply lowers attacker\'s Defense.',
    });
  }
}
