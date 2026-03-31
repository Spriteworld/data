import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SearingSunrazeSmash extends Move {
  constructor() {
    super({
      id: 724,
      name: 'searing sunraze smash',
      type: STEEL,
      category: PHYSICAL,
      power: 200,
      pp: 1,
      gen: 7,
    });
  }
}
