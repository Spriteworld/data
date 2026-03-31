import Move from '../Move.js';
import { ohko } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HornDrill extends Move {
  constructor() {
    super({
      id: 32,
      name: 'horn drill',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 30,
      pp: 5,
      gen: 1,
      description: 'A one-hit KO where the user spins like a drill. Fails against faster foes.',
    });
    this.onAttack = ohko();
  }
}
