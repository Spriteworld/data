import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FreezyFrost extends Move {
  constructor() {
    super({
      id: 739,
      name: 'freezy frost',
      type: ICE,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
