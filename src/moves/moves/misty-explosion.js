import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MistyExplosion extends Move {
  constructor() {
    super({
      id: 802,
      name: 'misty explosion',
      type: FAIRY,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful wave crash. Hurts the user too.',
    });
  }
}
