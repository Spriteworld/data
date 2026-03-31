import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Stomp extends Move {
  constructor() {
    super({
      id: 23,
      name: 'stomp',
      type: NORMAL,
      category: PHYSICAL,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Stomps the foe with a big foot. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
