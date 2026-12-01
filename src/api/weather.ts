export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  city: City;
  temperature: number;
  humidity: number;
  weatherCode: number;
}

interface GeocodingResponse {
  results?: {
    name: string;
    latitude: number;
    longitude: number;
  }[];
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
}

export async function searchCity(name: string): Promise<City> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to search city');
  }

  const data: GeocodingResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }

  return {
    name: data.results[0].name,
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
  };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number
): Promise<Omit<CurrentWeather, 'city'>> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to get current weather');
  }

  const data: ForecastResponse = await response.json();

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
  };
}
