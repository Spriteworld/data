import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class DoubleTeam extends Move {
  constructor() {
    super({
      id: 104,
      name: 'double team',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 1,
      description: 'Creates illusory copies of itself to boost evasiveness.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: 'EVASION', delta: 1 }]);
  }
}
