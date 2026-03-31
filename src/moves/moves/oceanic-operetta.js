import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class OceanicOperetta extends Move {
  constructor() {
    super({
      id: 697,
      name: 'oceanic operetta',
      type: WATER,
      category: SPECIAL,
      power: 195,
      pp: 1,
      gen: 7,
    });
  }
}
