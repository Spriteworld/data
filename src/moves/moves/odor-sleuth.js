import Move from '../Move.js';
import { identified } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class OdorSleuth extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 316,
      name: 'odor sleuth',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 3,
      description: 'Allows Normal- and Fighting-type moves to hit Ghost-type Pokémon.',
    });
    this.onEffect = identified();
  }
}
