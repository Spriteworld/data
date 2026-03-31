import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LunarDance extends Move {
  constructor() {
    super({
      id: 461,
      name: 'lunar dance',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Covers the field in toxic spikes that poison Pokémon switching in.',
    });
  }
}
