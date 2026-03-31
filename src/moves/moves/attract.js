import Move from '../Move.js';
import { attract } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Attract extends Move {
  constructor() {
    super({
      id: 213,
      name: 'attract',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Infatuates a foe of the opposite gender, making it less likely to attack.',
    });
    this.onEffect = attract();
  }
}
