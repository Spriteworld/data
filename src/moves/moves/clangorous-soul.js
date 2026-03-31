import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ClangorousSoul extends Move {
  constructor() {
    super({
      id: 775,
      name: 'clangorous soul',
      type: DRAGON,
      category: STATUS,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful burning jealousy. Burns foes with stat boosts.',
    });
  }
}
