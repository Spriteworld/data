import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CosmicPower extends Move {
  constructor() {
    super({
      id: 322,
      name: 'cosmic power',
      type: PSYCHIC,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Absorbs a mystical power to raise both Defense and Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 1 }, { target: 'self', stat: STATS.SPECIAL_DEFENSE, delta: 1 }]);
  }
}
