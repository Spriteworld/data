import BaseItem from './BaseItem.js';

export default class SSTicket extends BaseItem {
  constructor() {
    super({
      name: 'S.S. Ticket',
      category: 'key',
      description: 'A ticket for the S.S. Anne luxury liner.',
    });
  }
}
