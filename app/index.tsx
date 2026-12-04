import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
// import { RecentList } from '../src/components/RecentList'; // Part C
import { useTheme } from '../src/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  function search() {
    const city = text.trim();

    
    if (city === '') {
      setMessage('Enter a city name');
      return;
    }

    setMessage('');
    router.push(`/weather/${encodeURIComponent(city)}`);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text
        style={[
          styles.title,
          {
            color: theme.colors.text,
            fontFamily: theme.fontFamily,
            fontSize: theme.fontSizes.title,
          },
        ]}
      >
        Which city?
      </Text>

      <View style={styles.row}>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={search}
          returnKeyType="search"
          placeholder="City name"
          placeholderTextColor={theme.colors.textMuted}
          autoCapitalize="words"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: theme.colors.text,
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
              fontFamily: theme.fontFamily,
              fontSize: theme.fontSizes.body,
            },
          ]}
        />
        <Pressable
          onPress={search}
          accessibilityRole="button"
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
        >
          <Text
            style={{
              color: theme.colors.onPrimary,
              fontFamily: theme.fontFamily,
              fontSize: theme.fontSizes.body,
            }}
          >
            Search
          </Text>
        </Pressable>
      </View>

      {message !== '' && (
        <Text
          accessibilityRole="alert"
          style={{
            color: theme.colors.error,
            fontFamily: theme.fontFamily,
            fontSize: theme.fontSizes.small,
            marginTop: 8,
          }}
        >
          {message}
        </Text>
      )}

      {/* <RecentList /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { marginBottom: 12, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  button: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
  },
});