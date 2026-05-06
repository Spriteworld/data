import BaseItem from './BaseItem.js';

export default class MachBike extends BaseItem {
  constructor() {
    super({
      name: 'Mach Bike',
      category: 'key',
      description: 'A fast bike that charges up slopes and crumbling floors.',
    });
  }
}
