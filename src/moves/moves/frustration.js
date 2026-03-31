import Move from '../Move.js';
import { frustrationPower } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Frustration extends Move {
  constructor() {
    super({
      id: 218,
      name: 'frustration',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'An attack that grows more powerful the less the user likes its Trainer.',
    });
    this.onAttack = frustrationPower().bind(this);
  }
}
