import BaseItem from './BaseItem.js';

export default class BikeVoucher extends BaseItem {
  constructor() {
    super({
      name: 'Bike Voucher',
      category: 'key',
      description: 'A voucher for obtaining a bicycle from the Bike Shop.',
    });
  }
}
