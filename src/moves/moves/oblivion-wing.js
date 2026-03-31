import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class OblivionWing extends Move {
  constructor() {
    super({
      id: 613,
      name: 'oblivion wing',
      type: FLYING,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 6,
    });
  }
}
