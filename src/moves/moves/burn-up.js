import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BurnUp extends Move {
  constructor() {
    super({
      id: 682,
      name: 'burn up',
      type: FIRE,
      category: SPECIAL,
      power: 130,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
