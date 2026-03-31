import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class RevelationDance extends Move {
  constructor() {
    super({
      id: 686,
      name: 'revelation dance',
      type: NORMAL,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
