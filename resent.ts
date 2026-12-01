export const MAX_RECENT = 5;

/adds a city to the front of the list/
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (!name) return list;
  const rest = list.filter((c) => c.toLowerCase() !== name.toLowerCase());
  return [name, ...rest].slice(0, MAX_RECENT);
}

/removes a city from the list/
export function removeRecent(list: string[], city: string): string[] {
  const name = city.trim().toLowerCase();
  return list.filter((c) => c.toLowerCase() !== name);
}
