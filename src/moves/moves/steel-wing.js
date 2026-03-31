import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SteelWing extends Move {
  constructor() {
    super({
      id: 211,
      name: 'steel wing',
      type: STEEL,
      category: PHYSICAL,
      power: 70,
      accuracy: 90,
      pp: 25,
      gen: 2,
      description: 'Strikes with a steel-hard wing. May raise the user\'s Defense.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'self', stat: STATS.DEFENSE, delta: 1 }]);
  }
}
