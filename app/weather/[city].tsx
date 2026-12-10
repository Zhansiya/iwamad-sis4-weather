import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Pressable,
    RefreshControl,
    ScrollView,
} from 'react-native';
import { useTheme } from '../../src/theme';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';

function getWeatherIcon(description: string): string {
    switch (description) {
        case 'Clear':
            return '☀️';
        case 'Partly cloudy':
            return '🌤️';
        case 'Cloudy':
            return '☁️';
        case 'Fog':
            return '🌫️';
        case 'Drizzle':
            return '🌦️';
        case 'Rain':
            return '🌧️';
        case 'Snow':
            return '❄️';
        case 'Thunderstorm':
            return '⛈️';
        default:
            return '🌡️';
    }
}

export default function WeatherScreen() {
    const { city } = useLocalSearchParams<{ city: string }>();
    const theme = useTheme();

    const {
        data,
        isLoading,
        isError,
        isRefetching,
        error,
        refetch,
    } = useCityWeather(city);

    // only a city that was found is saved, under the name Open-Meteo gives it
    const { add } = useRecentSearches();
    useEffect(() => {
        if (data) add(data.city.name);
    }, [data]);

    if (isLoading) {
        return (
            <View
                style={[
                    styles.container,
                    styles.centered,
                    { backgroundColor: theme.colors.background },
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
                        fontFamily: theme.fontFamily,
                    }}
                >
                    Loading weather
                </Text>
            </View>
        );
    }

    if (isError || !data) {
        return (
            <View
                style={[
                    styles.container,
                    styles.centered,
                    { backgroundColor: theme.colors.background },
                ]}
            >
                <Text style={{ fontSize: 56 }}>⚠️</Text>

                <Text
                    style={{
                        color: theme.colors.error,
                        fontSize: theme.fontSizes.title,
                        fontWeight: 'bold',
                        textAlign: 'center',
                    }}
                >{error?.message === 'City not found'
                    ? 'City not found'
                    : 'Could not load the weather'}
                </Text>

                <Text
                    style={{
                        color: theme.colors.textMuted,
                        fontSize: theme.fontSizes.body,
                        textAlign: 'center',
                    }}
                >
                    {error?.message === 'City not found'
                        ? 'Please check the city name.'
                        : 'Please check your internet connection and try again.'}
                </Text>

                <Pressable
                    onPress={() => refetch()}
                    accessibilityRole="button"
                    accessibilityLabel="Retry weather request"
                    style={[
                        styles.retryButton,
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
                        Retry
                    </Text>
                </Pressable>
            </View>
        );
    }

    const description = describeWeather(data.weatherCode);

    return (
        <ScrollView
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
            }}
            contentContainerStyle={{
                padding: 20,
                flexGrow: 1,
            }}
            refreshControl={
                <RefreshControl
                    refreshing={isRefetching}
                    onRefresh={() => {
                        void refetch();
                    }}
                    tintColor={theme.colors.primary}
                    colors={[theme.colors.primary]}
                />
            }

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
                    {data.city.name}
                </Text>

                <Text style={styles.weatherIcon}>
                    {getWeatherIcon(description)}
                </Text>

                <Text
                    style={{
                        color: theme.colors.text,
                        fontSize: theme.fontSizes.display,
                        fontFamily: theme.fontFamily,
                        fontWeight: 'bold',
                    }}
                >
                    {data.temperature}°C
                </Text>

                <Text
                    style={{
                        color: theme.colors.textMuted,
                        fontSize: theme.fontSizes.body,
                        fontFamily: theme.fontFamily,
                    }}
                >
                    {description}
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
                        {data.humidity}%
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
                Weather data provided by Open-Meteo
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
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
    retryButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
    },
});
