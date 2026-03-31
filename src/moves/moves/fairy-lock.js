import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FairyLock extends Move {
  constructor() {
    super({
      id: 587,
      name: 'fairy lock',
      type: FAIRY,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful hyperspace fury.',
    });
  }
}
