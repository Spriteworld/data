import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Bestow extends Move {
  constructor() {
    super({
      id: 516,
      name: 'bestow',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful spacial rend.',
    });
  }
}
