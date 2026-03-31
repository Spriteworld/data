import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class StokedSparksurfer extends Move {
  constructor() {
    super({
      id: 700,
      name: 'stoked sparksurfer',
      type: ELECTRIC,
      category: SPECIAL,
      power: 175,
      pp: 1,
      gen: 7,
    });
  }
}
