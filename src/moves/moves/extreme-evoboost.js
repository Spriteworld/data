import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ExtremeEvoboost extends Move {
  constructor() {
    super({
      id: 702,
      name: 'extreme evoboost',
      type: NORMAL,
      category: STATUS,
      pp: 1,
      gen: 7,
    });
  }
}
