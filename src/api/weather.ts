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