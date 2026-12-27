import Bicycle from './Bicycle.js';

/** Emerald's trick bike: wheelies, bunny hops and jumps to the side. */
export default class AcroBike extends Bicycle {
  constructor() {
    super({ name: 'Acro Bike', kind: 'acro', description: 'A folding bicycle capable of jumps and wheelies.' });
  }
}
