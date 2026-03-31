import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class BabyDollEyes extends Move {
  constructor() {
    super({
      id: 608,
      name: 'baby-doll eyes',
      type: FAIRY,
      category: STATUS,
      accuracy: 100,
      pp: 30,
      gen: 6,
    });
  }
}
