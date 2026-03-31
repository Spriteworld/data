import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GastroAcid extends Move {
  constructor() {
    super({
      id: 380,
      name: 'gastro acid',
      type: POISON,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Uses a strange orange light to hurt the foe, then lowers its Sp. Def.',
    });
  }
}
