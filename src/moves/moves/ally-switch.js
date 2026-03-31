import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AllySwitch extends Move {
  constructor() {
    super({
      id: 502,
      name: 'ally switch',
      type: PSYCHIC,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful razorous wind.',
    });
  }
}
