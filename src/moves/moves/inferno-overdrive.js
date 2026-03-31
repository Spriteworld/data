import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class InfernoOverdrive extends Move {
  constructor() {
    super({
      id: 641,
      name: 'inferno overdrive',
      type: FIRE,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
