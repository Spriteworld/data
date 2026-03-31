import { range } from './range';

describe('range', () => {
  test('should return array with 5 elements in', () => {
    expect(range(1, 5)).toEqual([1,2,3,4,5]);
  });
});