import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class StrengthSap extends Move {
  constructor() {
    super({
      id: 668,
      name: 'strength sap',
      type: GRASS,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
