import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LetsSnuggleForever extends Move {
  constructor() {
    super({
      id: 726,
      name: "let's snuggle forever",
      type: FAIRY,
      category: PHYSICAL,
      power: 190,
      pp: 1,
      gen: 7,
    });
  }
}
