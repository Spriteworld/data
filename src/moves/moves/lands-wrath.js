import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LandsWrath extends Move {
  constructor() {
    super({
      id: 616,
      name: "land's wrath",
      type: GROUND,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 6,
    });
  }
}
