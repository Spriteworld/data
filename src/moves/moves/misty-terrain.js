import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MistyTerrain extends Move {
  constructor() {
    super({
      id: 581,
      name: 'misty terrain',
      type: FAIRY,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful fairy lock.',
    });
  }
}
