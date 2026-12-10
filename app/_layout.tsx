
import { Stack, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query';
import {
    ThemeProvider,
    useTheme,
    useToggleTheme,
} from '../src/theme';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';

const queryClient = new QueryClient();

function Navigation() {
    const theme = useTheme();
    const toggleTheme = useToggleTheme();
    const router = useRouter();

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: theme.colors.background,
                },
                headerTintColor: theme.colors.text,
                contentStyle: {
                    backgroundColor: theme.colors.background,
                },
                headerRight: () => (
                    <Pressable
                        onPress={toggleTheme}
                        accessibilityRole="button"
                        accessibilityLabel="Switch color theme"
                        style={{
                            padding: 8,
                            marginRight: 8,
                            borderRadius: 10,
                            backgroundColor: theme.colors.card,
                        }}
                    >
                        <Text style={{ fontSize: 22 }}>
                            {theme.dark ? '☀️' : '🌙'}
                        </Text>
                    </Pressable>
                ),
            }}
        >
            <Stack.Screen
                name="index"
                options={{ title: 'Weather App' }}
            />
            <Stack.Screen
                name="weather/[city]"
                options={({ route }) => ({
                    title: (route.params as { city?: string })?.city
                        || 'Weather Details',
                    headerLeft: () => (
                        <Pressable
                            onPress={() => router.back()}
                            accessibilityRole="button"
                            accessibilityLabel="Go back"
                            style={{
                                padding: 8,
                                marginRight: 8,
                                borderRadius: 10,
                                backgroundColor: theme.colors.card,
                            }}
                        >
                            <Text style={{ fontSize: 28 }}>
                                {theme.dark ? '⬅️' : '⬅️'}
                            </Text>
                        
                        </Pressable>
                    )
                })}
            />
            <Stack.Screen
                name="+not-found"
                options={{ title: 'Page not found' }}
            />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <RecentSearchesProvider>
                    <Navigation />
                </RecentSearchesProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
}
