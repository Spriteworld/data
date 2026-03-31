import Move from '../Move.js';
import { confuse } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TeeterDance extends Move {
  constructor() {
    super({
      id: 298,
      name: 'teeter dance',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Dances in a ferocious manner to confuse all adjacent Pokémon.',
    });
    this.onEffect = confuse();
  }
}
