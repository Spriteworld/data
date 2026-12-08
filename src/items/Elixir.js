import BaseItem from './BaseItem.js';

export default class Elixir extends BaseItem {
  constructor() {
    super({
      name: 'Elixir',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 3000,
      description: 'Restores 10 PP to all moves.',
      onUse: (target, action) => {
        const moves = target.getMoves ? target.getMoves() : [];
        let totalRestored = 0;
        for (const move of moves) {
          const restored = Math.min(10, move.pp.max - move.pp.current);
          move.pp.current += restored;
          totalRestored += restored;
        }
        if (totalRestored === 0) {
          return { message: `${target.getName()}'s moves are already at full PP.` };
        }
        return {
          player:  action.player.getName(),
          message: `${target.getName()}'s PP was restored!`,
        };
      },
    });
  }
}
