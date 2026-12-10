import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('turns the codes of the table into words', () => {
    expect(describeWeather(0)).toBe('Clear');
    expect(describeWeather(2)).toBe('Partly cloudy');
    expect(describeWeather(3)).toBe('Cloudy');
    expect(describeWeather(45)).toBe('Fog');
    expect(describeWeather(55)).toBe('Drizzle');
    expect(describeWeather(81)).toBe('Rain');
    expect(describeWeather(86)).toBe('Snow');
    expect(describeWeather(95)).toBe('Thunderstorm');
  });

  it('says Unknown for a code that is not in the table', () => {
    expect(describeWeather(4)).toBe('Unknown');
    expect(describeWeather(100)).toBe('Unknown');
  });
});
