import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PsychicTerrain extends Move {
  constructor() {
    super({
      id: 678,
      name: 'psychic terrain',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 7,
    });
  }
}
