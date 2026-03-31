import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class NastyPlot extends Move {
  constructor() {
    super({
      id: 417,
      name: 'nasty plot',
      type: DARK,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Attacks with a powerful Ice-type punch. May freeze the foe.',
    });
  }
}
