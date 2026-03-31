import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MetalClaw extends Move {
  constructor() {
    super({
      id: 232,
      name: 'metal claw',
      type: STEEL,
      category: PHYSICAL,
      power: 50,
      accuracy: 95,
      pp: 35,
      gen: 2,
      description: 'Rakes with a steel-hard claw. May raise the user\'s Attack.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'self', stat: STATS.ATTACK, delta: 1 }]);
  }
}
