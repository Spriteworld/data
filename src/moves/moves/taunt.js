import Move from '../Move.js';
import { taunt } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Taunt extends Move {
  constructor() {
    super({
      id: 269,
      name: 'taunt',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Taunts the foe into a rage, preventing it from using status moves for 2–4 turns.',
    });
    this.onEffect = taunt();
  }
}
