import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GenesisSupernova extends Move {
  constructor() {
    super({
      id: 703,
      name: 'genesis supernova',
      type: PSYCHIC,
      category: SPECIAL,
      power: 185,
      pp: 1,
      gen: 7,
    });
  }
}
