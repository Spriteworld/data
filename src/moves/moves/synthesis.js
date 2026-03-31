import Move from '../Move.js';
import { weatherHeal } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Synthesis extends Move {
  constructor() {
    super({
      id: 235,
      name: 'synthesis',
      type: GRASS,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Restores HP in proportion to the intensity of sunlight.',
    });
    this.onEffect = weatherHeal();
  }
}
