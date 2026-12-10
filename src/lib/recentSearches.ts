// Pure functions: no AsyncStorage, no React. They take a list and return a NEW list.
export const MAX_RECENT = 5;

// Adds a city to the front of the list: newest first, no duplicates (ignoring case), at most 5.
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (!name) {
    return list;
  }
  const rest = list.filter((item) => item.toLowerCase() !== name.toLowerCase());
  return [name, ...rest].slice(0, MAX_RECENT);
}

// Removes a city from the list (ignoring case).
export function removeRecent(list: string[], city: string): string[] {
  const name = city.trim().toLowerCase();
  return list.filter((item) => item.toLowerCase() !== name);
}
