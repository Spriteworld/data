import Move from '../Move.js';
import { recoil } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class TakeDown extends Move {
  constructor() {
    super({
      id: 36,
      name: 'take down',
      type: NORMAL,
      category: PHYSICAL,
      power: 90,
      accuracy: 85,
      pp: 20,
      gen: 1,
      description: 'A reckless charge that also hurts the user a little.',
    });
    this.onEffect = recoil(1 / 4);
  }
}
