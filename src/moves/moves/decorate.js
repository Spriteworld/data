import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Decorate extends Move {
  constructor() {
    super({
      id: 777,
      name: 'decorate',
      type: FAIRY,
      category: STATUS,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful poltergeist. Fails if the foe has no item.',
    });
  }
}
