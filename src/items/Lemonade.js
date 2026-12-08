import BaseItem from './BaseItem.js';

export default class Lemonade extends BaseItem {
  constructor() {
    super({
      name: 'Lemonade',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 350,
      description: 'Restores 80 HP to a Pokémon.',
      onUse: (target, action) => {
        if (target.currentHp <= 0) {
          return { message: `${target.getName()} has fainted and cannot be healed.` };
        }
        if (target.currentHp === target.maxHp) {
          return { message: `${target.getName()}'s HP is already full.` };
        }
        const restoredHp = Math.min(80, target.maxHp - target.currentHp);
        target.currentHp += restoredHp;
        return {
          player:     action.player.getName(),
          restoredHp,
          currentHp:  target.currentHp,
          message:    `${action.player.getName()} used Lemonade, restored ${restoredHp} HP to ${target.getName()}.`,
        };
      },
    });
  }
}
