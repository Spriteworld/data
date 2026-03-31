import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ForestsCurse extends Move {
  constructor() {
    super({
      id: 571,
      name: "forest's curse",
      type: GRASS,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful draining kiss. Drains HP.',
    });
  }
}
