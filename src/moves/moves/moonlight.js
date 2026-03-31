import Move from '../Move.js';
import { weatherHeal } from '../effects/index.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Moonlight extends Move {
  constructor({ type = FAIRY } = {}) {
    super({
      id: 236,
      name: 'moonlight',
      type: type,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Restores HP based on the phase of the moon and weather conditions.',
    });
    this.onEffect = weatherHeal();
  }
}
