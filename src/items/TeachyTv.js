import BaseItem from './BaseItem.js';

export default class TeachyTv extends BaseItem {
  constructor() {
    super({
      name: 'Teachy TV',
      category: 'key',
      description: 'A TV set tuned to an advice program for Trainers.',
      onUse: (field) => {
        field.openTeachyTv();
        return true;
      },
    });
  }
}
