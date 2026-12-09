import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'recent-searches';

// Reads the saved list. Nothing saved yet, or broken data: an empty list.
export async function loadRecent(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

// AsyncStorage keeps only strings, so the list is saved as JSON.
export async function saveRecent(list: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // saving failed: the list still works until the app is closed
  }
}
