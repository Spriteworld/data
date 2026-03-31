import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HydroVortex extends Move {
  constructor() {
    super({
      id: 643,
      name: 'hydro vortex',
      type: WATER,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
