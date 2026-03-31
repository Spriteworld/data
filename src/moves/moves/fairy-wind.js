import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FairyWind extends Move {
  constructor() {
    super({
      id: 584,
      name: 'fairy wind',
      type: FAIRY,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 6,
      description: 'Attacks with a powerful confide. Lowers the foe\'s Sp. Atk.',
    });
  }
}
