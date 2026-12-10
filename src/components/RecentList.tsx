import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

// The list under the search: tap = search again, long-press = remove.
export function RecentList() {
  const theme = useTheme();
  const router = useRouter();
  const { recent, remove } = useRecentSearches();

  if (recent.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          { color: theme.colors.text, fontFamily: theme.fontFamily, fontSize: theme.fontSizes.body },
        ]}
      >
        Recent searches
      </Text>
      <Text
        style={{
          color: theme.colors.textMuted,
          fontFamily: theme.fontFamily,
          fontSize: theme.fontSizes.small,
          marginBottom: 8,
        }}
      >
        Tap a city to search again. Long-press it to remove it.
      </Text>
      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => router.push(`/weather/${encodeURIComponent(city)}`)}
          onLongPress={() => remove(city)}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.row,
            {
              backgroundColor: pressed ? theme.colors.border : theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text
            style={{ color: theme.colors.text, fontFamily: theme.fontFamily, fontSize: theme.fontSizes.body }}
          >
            {city}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 24 },
  heading: { fontWeight: '600', marginBottom: 4 },
  row: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
});
