import Move from '../Move.js';
import { batonPass } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class BatonPass extends Move {
  constructor() {
    super({
      id: 226,
      name: 'baton pass',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 2,
      description: 'Switches out while passing stat changes to the replacement Pokémon.',
    });
    this.onEffect = batonPass();
  }
}
