import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PhotonGeyser extends Move {
  constructor() {
    super({
      id: 722,
      name: 'photon geyser',
      type: PSYCHIC,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
