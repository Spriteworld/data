import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ClangorousSoulblaze extends Move {
  constructor() {
    super({
      id: 728,
      name: 'clangorous soulblaze',
      type: DRAGON,
      category: SPECIAL,
      power: 185,
      pp: 1,
      gen: 7,
    });
  }
}
