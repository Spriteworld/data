import Ether from './Ether.js';
import MaxEther from './MaxEther.js';
import Elixir from './Elixir.js';
import MaxElixir from './MaxElixir.js';

const action = { player: { getName: () => 'RED' } };

function move(name, current, max) {
  return { name, pp: { current, max } };
}

function makeTarget(moves) {
  return { getName: () => 'PIKACHU', getMoves: moves ? () => moves : undefined };
}

describe.each([
  [Ether, 'Ether', 1200],
  [MaxEther, 'Max Ether', 2000],
  [Elixir, 'Elixir', 3000],
  [MaxElixir, 'Max Elixir', 4500],
])('%p metadata', (Item, name, price) => {
  test('has the expected name, category and price', () => {
    const item = new Item();
    expect(item.getName()).toBe(name);
    expect(item.getCategory()).toBe('medicine');
    expect(item.price).toBe(price);
  });
});

describe('Ether.onUse', () => {
  test.each([
    ['restores 10 PP to the lowest-PP move', [3, 35], 10, 13],
    ['caps at max PP', [30, 35], 5, 35],
  ])('%s', (_, [current, max], restored, after) => {
    const moves = [move('Tackle', 35, 35), move('Thunder', current, max)];
    const result = new Ether().onUse(makeTarget(moves), action);
    expect(moves[1].pp.current).toBe(after);
    expect(moves[0].pp.current).toBe(35);
    expect(result).toEqual({
      player: 'RED',
      move: 'Thunder',
      restoredPp: restored,
      message: `RED used Ether, restored ${restored} PP to Thunder!`,
    });
  });

  test('picks the depleted move with the lowest current PP', () => {
    const moves = [move('A', 10, 20), move('B', 2, 5), move('C', 4, 40)];
    const result = new Ether().onUse(makeTarget(moves), action);
    expect(result.move).toBe('B');
    expect(moves.map(m => m.pp.current)).toEqual([10, 5, 4]);
  });

  test('ignores full moves even when their PP is lower', () => {
    const moves = [move('Full', 5, 5), move('Low', 10, 20)];
    const result = new Ether().onUse(makeTarget(moves), action);
    expect(result.move).toBe('Low');
    expect(moves[1].pp.current).toBe(20);
  });

  test.each([
    ['getMoves is missing', undefined],
    ['the moveset is empty', []],
  ])('reports no moves when %s', (_, moves) => {
    expect(new Ether().onUse(makeTarget(moves), action)).toEqual({
      message: 'PIKACHU has no moves to restore.',
    });
  });

  test('reports full PP when no move is depleted', () => {
    const moves = [move('Tackle', 35, 35)];
    expect(new Ether().onUse(makeTarget(moves), action)).toEqual({
      message: 'PIKACHU\'s moves are already at full PP.',
    });
  });
});

describe('MaxEther.onUse', () => {
  test('fully restores the depleted move with the lowest PP', () => {
    const moves = [move('A', 10, 20), move('B', 0, 5), move('C', 1, 40)];
    expect(new MaxEther().onUse(makeTarget(moves), action)).toEqual({
      player: 'RED',
      restoredPp: 5,
      message: 'B\'s PP was fully restored!',
    });
    expect(moves.map(m => m.pp.current)).toEqual([10, 5, 1]);
  });

  test.each([
    ['getMoves is missing', undefined],
    ['the moveset is empty', []],
    ['all moves are full', [move('Tackle', 35, 35)]],
  ])('has no effect when %s', (_, moves) => {
    expect(new MaxEther().onUse(makeTarget(moves), action)).toEqual({
      message: 'PIKACHU\'s moves are already at full PP.',
    });
  });
});

describe('Elixir.onUse', () => {
  test('restores up to 10 PP to every move', () => {
    const moves = [move('A', 0, 35), move('B', 8, 10), move('C', 5, 5)];
    expect(new Elixir().onUse(makeTarget(moves), action)).toEqual({
      player: 'RED',
      message: 'PIKACHU\'s PP was restored!',
    });
    expect(moves.map(m => m.pp.current)).toEqual([10, 10, 5]);
  });

  test.each([
    ['getMoves is missing', undefined],
    ['the moveset is empty', []],
    ['all moves are full', [move('Tackle', 35, 35)]],
  ])('has no effect when %s', (_, moves) => {
    expect(new Elixir().onUse(makeTarget(moves), action)).toEqual({
      message: 'PIKACHU\'s moves are already at full PP.',
    });
  });
});

describe('MaxElixir.onUse', () => {
  test('fully restores the PP of every move', () => {
    const moves = [move('A', 0, 35), move('B', 8, 10), move('C', 5, 5)];
    expect(new MaxElixir().onUse(makeTarget(moves), action)).toEqual({
      player: 'RED',
      message: 'PIKACHU\'s PP was fully restored!',
    });
    expect(moves.map(m => m.pp.current)).toEqual([35, 10, 5]);
  });

  test.each([
    ['getMoves is missing', undefined],
    ['the moveset is empty', []],
    ['all moves are full', [move('Tackle', 35, 35)]],
  ])('has no effect when %s', (_, moves) => {
    expect(new MaxElixir().onUse(makeTarget(moves), action)).toEqual({
      message: 'PIKACHU\'s moves are already at full PP.',
    });
  });
});
