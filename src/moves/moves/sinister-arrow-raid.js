import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SinisterArrowRaid extends Move {
  constructor() {
    super({
      id: 695,
      name: 'sinister arrow raid',
      type: GHOST,
      category: PHYSICAL,
      power: 180,
      pp: 1,
      gen: 7,
    });
  }
}
