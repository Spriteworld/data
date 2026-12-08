import BaseItem from './BaseItem.js';

export default class MoomooMilk extends BaseItem {
  constructor() {
    super({
      name: 'Moomoo Milk',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 500,
      description: 'Restores 100 HP to a Pokémon.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be healed.` };
        }
        if (target.currentHp === target.maxHp) {
          return { message: `${target.getName()}'s HP is already full.` };
        }
        const restoredHp = Math.min(100, target.maxHp - target.currentHp);
        target.currentHp += restoredHp;
        return {
          player:     action.player.getName(),
          restoredHp,
          currentHp:  target.currentHp,
          message:    `${action.player.getName()} used Moomoo Milk, restored ${restoredHp} HP to ${target.getName()}.`,
        };
      },
    });
  }
}
