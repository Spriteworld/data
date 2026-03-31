import Move from '../Move.js';
import { perishSong } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PerishSong extends Move {
  constructor() {
    super({
      id: 195,
      name: 'perish song',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'All Pokémon that hear this haunting song faint after 3 turns.',
    });
    this.onEffect = perishSong();
  }
}
