import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LightOfRuin extends Move {
  constructor() {
    super({
      id: 617,
      name: 'light of ruin',
      type: FAIRY,
      category: SPECIAL,
      power: 140,
      accuracy: 90,
      pp: 5,
      gen: 6,
    });
  }
}
