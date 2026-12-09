
import { useLocalSearchParams } from 'expo-router';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Pressable,
} from 'react-native';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
    const { city } = useLocalSearchParams<{ city: string }>();
    const theme = useTheme();
    const isLoading: boolean = false;
    const isError: boolean = false;
    // Temporary sample data until Part A is integrated.
    const weather = {
        temperature: 12,
        humidity: 65,
        description: 'Partly cloudy',
    };


    if (isLoading) {
        return (
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: theme.colors.background,
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 16,
                    },
                ]}
            >
                <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                />

                <Text
                    style={{
                        color: theme.colors.textMuted,
                        fontSize: theme.fontSizes.body,
                    }}
                >
                    Loading weather data...
                </Text>
            </View>
        );
    }

    if (isError) {
        return (
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: theme.colors.background,
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 16,
                    },
                ]}
            >
                <Text style={{ fontSize: 56 }}>⚠️</Text>

                <Text
                    style={{
                        color: theme.colors.error,
                        fontSize: theme.fontSizes.title,
                        fontWeight: 'bold',
                    }}
                >
                    Unable to load weather
                </Text>

                <Text
                    style={{
                        color: theme.colors.textMuted,
                        fontSize: theme.fontSizes.body,
                        textAlign: 'center',
                    }}
                >
                    Please check the city name or your internet connection.
                </Text>
            </View>
        );
    }


    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <View
                style={[
                    styles.card,
                    {
                        backgroundColor: theme.colors.card,
                        borderColor: theme.colors.border,
                    },
                ]}
            >
                <Text
                    style={{
                        color: theme.colors.text,
                        fontSize: theme.fontSizes.title,
                        fontFamily: theme.fontFamily,
                        fontWeight: 'bold',
                    }}
                >
                    {city}
                </Text>

                <Text style={styles.weatherIcon}>🌤️</Text>

                <Text
                    style={{
                        color: theme.colors.text,
                        fontSize: theme.fontSizes.display,
                        fontFamily: theme.fontFamily,
                        fontWeight: 'bold',
                    }}
                >
                    {weather.temperature}°C
                </Text>

                <Text
                    style={{
                        color: theme.colors.textMuted,
                        fontSize: theme.fontSizes.body,
                        fontFamily: theme.fontFamily,
                    }}
                >
                    {weather.description}
                </Text>

                <View
                    style={[
                        styles.divider,
                        { backgroundColor: theme.colors.border },
                    ]}
                />

                <View style={styles.infoRow}>
                    <Text
                        style={{
                            color: theme.colors.textMuted,
                            fontSize: theme.fontSizes.body,
                        }}
                    >
                        💧 Humidity
                    </Text>

                    <Text
                        style={{
                            color: theme.colors.text,
                            fontSize: theme.fontSizes.body,
                            fontWeight: 'bold',
                        }}
                    >
                        {weather.humidity}%
                    </Text>
                </View>
            </View>

            <Text
                style={{
                    color: theme.colors.textMuted,
                    fontSize: theme.fontSizes.small,
                    textAlign: 'center',
                    marginTop: 16,
                }}
            >
                Preview — sample weather data
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 500,
        alignSelf: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 20,
        padding: 24,
        gap: 12,
    },
    weatherIcon: {
        fontSize: 64,
        marginVertical: 8,
    },
    divider: {
        width: '100%',
        height: 1,
        marginVertical: 8,
    },
    infoRow: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
