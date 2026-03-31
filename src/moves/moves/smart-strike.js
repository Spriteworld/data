import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SmartStrike extends Move {
  constructor() {
    super({
      id: 684,
      name: 'smart strike',
      type: STEEL,
      category: PHYSICAL,
      power: 70,
      pp: 10,
      gen: 7,
    });
  }
}
