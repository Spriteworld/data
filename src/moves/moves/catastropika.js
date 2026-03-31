import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Catastropika extends Move {
  constructor() {
    super({
      id: 658,
      name: 'catastropika',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 210,
      pp: 1,
      gen: 7,
    });
  }
}
