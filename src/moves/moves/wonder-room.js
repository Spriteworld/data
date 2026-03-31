import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class WonderRoom extends Move {
  constructor() {
    super({
      id: 472,
      name: 'wonder room',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful quake. Always hits Pokémon using Dig.',
    });
  }
}
