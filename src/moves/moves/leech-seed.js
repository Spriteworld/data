import Move from '../Move.js';
import { leechSeed } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LeechSeed extends Move {
  constructor() {
    super({
      id: 73,
      name: 'leech seed',
      type: GRASS,
      category: STATUS,
      accuracy: 90,
      pp: 10,
      gen: 1,
      description: 'Plants a seed that steals HP from the foe each turn.',
    });
    this.onEffect = leechSeed();
  }
}
