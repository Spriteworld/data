import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FloatyFall extends Move {
  constructor() {
    super({
      id: 731,
      name: 'floaty fall',
      type: FLYING,
      category: PHYSICAL,
      power: 90,
      accuracy: 95,
      pp: 15,
      gen: 7,
    });
  }
}
