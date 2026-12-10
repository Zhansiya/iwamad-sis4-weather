
import { useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
    const router = useRouter();
    const theme = useTheme();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text style={{ fontSize: 64 }}>🔍</Text>

            <Text
                style={{
                    color: theme.colors.text,
                    fontSize: theme.fontSizes.title,
                    fontFamily: theme.fontFamily,
                    fontWeight: 'bold',
                }}
            >
                Page not found
            </Text>

            <Text
                style={{
                    color: theme.colors.textMuted,
                    fontSize: theme.fontSizes.body,
                    textAlign: 'center',
                }}
            >
                The page you are looking for does not exist.
            </Text>

            <Pressable
                onPress={() => router.replace('/')}
                style={[
                    styles.button,
                    { backgroundColor: theme.colors.primary },
                ]}
            >
                <Text
                    style={{
                        color: theme.colors.onPrimary,
                        fontSize: theme.fontSizes.body,
                        fontWeight: 'bold',
                    }}
                >
                    Back to home
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 16,
    },
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        marginTop: 8,
    },
});
