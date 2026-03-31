import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MiracleEye extends Move {
  constructor() {
    super({
      id: 357,
      name: 'miracle eye',
      type: PSYCHIC,
      category: STATUS,
      pp: 40,
      gen: 4,
      description: 'Assaults the foe with a powerful suction-cup grip.',
    });
  }
}
