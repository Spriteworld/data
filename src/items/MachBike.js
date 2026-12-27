import Bicycle from './Bicycle.js';

/** Emerald's fast bike: it gathers speed, and keeps rolling when the way is let go. */
export default class MachBike extends Bicycle {
  constructor() {
    super({ name: 'Mach Bike', kind: 'mach', description: 'A folding bicycle that doubles your speed or better.' });
  }
}
