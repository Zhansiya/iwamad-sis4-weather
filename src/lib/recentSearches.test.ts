import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Oslo'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });

  it('keeps no duplicates, ignoring case', () => {
    expect(addRecent(['Oslo', 'almaty'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });

  it('keeps at most five cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });

  it('does not change the list it was given', () => {
    const list = ['Oslo'];
    addRecent(list, 'Almaty');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes a city, ignoring case', () => {
    expect(removeRecent(['Almaty', 'Oslo'], 'almaty')).toEqual(['Oslo']);
  });

  it('leaves the list as it was when the city is not there', () => {
    expect(removeRecent(['Almaty', 'Oslo'], 'Kyoto')).toEqual(['Almaty', 'Oslo']);
  });
});
