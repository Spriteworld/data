import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class OriginPulse extends Move {
  constructor() {
    super({
      id: 618,
      name: 'origin pulse',
      type: WATER,
      category: SPECIAL,
      power: 110,
      accuracy: 85,
      pp: 10,
      gen: 6,
    });
  }
}
