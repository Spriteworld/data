import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockSlide extends Move {
  constructor() {
    super({
      id: 157,
      name: 'rock slide',
      type: ROCK,
      category: PHYSICAL,
      power: 75,
      accuracy: 90,
      pp: 10,
      gen: 1,
      description: 'Hurls large boulders at the foe. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
