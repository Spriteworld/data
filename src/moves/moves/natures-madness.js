import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class NaturesMadness extends Move {
  constructor() {
    super({
      id: 717,
      name: "nature's madness",
      type: FAIRY,
      category: SPECIAL,
      accuracy: 90,
      pp: 10,
      gen: 7,
    });
  }
}
