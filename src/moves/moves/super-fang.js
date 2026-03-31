import Move from '../Move.js';
import { superFang } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SuperFang extends Move {
  constructor() {
    super({
      id: 162,
      name: 'super fang',
      type: NORMAL,
      category: PHYSICAL,
      accuracy: 90,
      pp: 10,
      gen: 1,
      description: 'Attacks with sharp fangs and cuts the foe\'s current HP in half.',
    });
    this.onAttack = superFang().bind(this);
  }
}
