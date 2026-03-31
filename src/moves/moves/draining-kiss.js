import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DrainingKiss extends Move {
  constructor() {
    super({
      id: 577,
      name: 'draining kiss',
      type: FAIRY,
      category: SPECIAL,
      power: 50,
      accuracy: 100,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful play rough. May lower the foe\'s Attack.',
    });
  }
}
