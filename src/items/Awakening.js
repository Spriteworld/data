import BaseItem from './BaseItem.js';
import { cureStatus, targetHasStatus } from './itemStatus.js';

export default class Awakening extends BaseItem {
  constructor() {
    super({
      name: 'Awakening',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 250,
      description: 'Wakes up a sleeping Pokémon.',
      onUse: (target, action) => {
        if (!targetHasStatus(target, ['SLEEP'])) {
          return { message: `It won't have any effect.` };
        }
        cureStatus(target, ['SLEEP']);
        return {
          player:  action.player.getName(),
          message: `${target.getName()} woke up!`,
        };
      },
    });
  }
}
