import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GrassyTerrain extends Move {
  constructor() {
    super({
      id: 580,
      name: 'grassy terrain',
      type: GRASS,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful boomburst.',
    });
  }
}
