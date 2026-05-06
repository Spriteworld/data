import BaseItem from './BaseItem.js';

export default class DevonGoods extends BaseItem {
  constructor() {
    super({
      name: 'Devon Goods',
      category: 'key',
      description: 'A package of machine parts for Steven from Devon Corporation.',
    });
  }
}
