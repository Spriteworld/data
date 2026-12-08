import BaseItem from './BaseItem.js';

export default class MaxRevive extends BaseItem {
  constructor() {
    super({
      name: 'Max Revive',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 4000,
      description: 'Revives a fainted Pokémon to full HP.',
      onUse: (target, action) => {
        if (target.currentHp > 0) {
          return { message: `${target.getName()} is not fainted.` };
        }
        target.currentHp = target.maxHp;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was fully revived!`,
        };
      },
    });
  }
}
