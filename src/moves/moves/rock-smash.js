import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockSmash extends Move {
  constructor({ power = 40 } = {}) {
    super({
      id: 249,
      name: 'rock smash',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Smashes the foe with a mighty blow. May lower its Defense.',
    });
    this.onEffect = secondaryStageChange(50, [{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
