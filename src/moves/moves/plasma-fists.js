import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PlasmaFists extends Move {
  constructor() {
    super({
      id: 721,
      name: 'plasma fists',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
