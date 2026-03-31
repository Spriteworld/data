import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IceBall extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 301,
      name: 'ice ball',
      type: ICE,
      category: category,
      power: 30,
      accuracy: 90,
      pp: 20,
      gen: 3,
      description: 'Rolls into a ball and attacks with rising power for 5 consecutive turns.',
    });
  }
}
