import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TectonicRage extends Move {
  constructor() {
    super({
      id: 631,
      name: 'tectonic rage',
      type: GROUND,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
