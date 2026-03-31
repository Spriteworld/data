import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { fakeOutAttack } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FakeOut extends Move {
  constructor() {
    super({
      id: 252,
      name: 'fake out',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 10,
      gen: 3,
      priority: 1,
      description: 'Startles the foe with a quick jab to make it flinch. Only works on the first turn out.',
    });
    this.onAttack = fakeOutAttack().bind(this);
    this.onEffect = flinch(100);
  }
}
