import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { teleportFail } from '../effects/index.js';

export default class Teleport extends Move {
  constructor() {
    super({
      id: 100,
      name: 'teleport',
      type: PSYCHIC,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Teleports away to escape from battle instantly.',
    });
    this.onEffect = teleportFail();
  }
}
