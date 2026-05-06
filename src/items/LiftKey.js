import BaseItem from './BaseItem.js';

export default class LiftKey extends BaseItem {
  constructor() {
    super({
      name: 'Lift Key',
      category: 'key',
      description: 'A key that operates the elevator in the Team Rocket Hideout.',
    });
  }
}
