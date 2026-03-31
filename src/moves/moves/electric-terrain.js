import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ElectricTerrain extends Move {
  constructor() {
    super({
      id: 604,
      name: 'electric terrain',
      type: ELECTRIC,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful hold back.',
    });
  }
}
