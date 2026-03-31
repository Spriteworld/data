import Move from '../Move.js';
import { returnPower } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Return extends Move {
  constructor() {
    super({
      id: 216,
      name: 'return',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'An attack that grows more powerful the more the user likes its Trainer.',
    });
    this.onAttack = returnPower().bind(this);
  }
}
