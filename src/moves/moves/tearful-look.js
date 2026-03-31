import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TearfulLook extends Move {
  constructor() {
    super({
      id: 715,
      name: 'tearful look',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 7,
    });
  }
}
