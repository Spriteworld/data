import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Moonblast extends Move {
  constructor() {
    super({
      id: 585,
      name: 'moonblast',
      type: FAIRY,
      category: SPECIAL,
      power: 95,
      accuracy: 100,
      pp: 15,
      gen: 6,
      description: 'Attacks with a powerful diamond storm. May raise Defense.',
    });
  }
}
