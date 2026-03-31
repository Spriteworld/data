import Move from '../Move.js';
import { weatherHeal } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MorningSun extends Move {
  constructor() {
    super({
      id: 234,
      name: 'morning sun',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Restores HP in proportion to the intensity of sunlight.',
    });
    this.onEffect = weatherHeal();
  }
}
