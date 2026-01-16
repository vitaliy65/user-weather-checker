import { DailyForecast, WeatherInfo } from '../types';
import { weatherCodeToIcon } from './userUtils';

type WeatherApiResponse = {
    current_weather?: {
        weathercode?: number;
        temperature?: number;
    };
    daily?: {
        time?: string[];
        weathercode?: number[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
    };
};

export function parseWeatherData(data: WeatherApiResponse): WeatherInfo {
    // current weather
    const weatherCode = data.current_weather?.weathercode;
    const currentTemp = data.current_weather?.temperature ?? null;

    // weather forecast for 7 days
    const forecast = parseForecast(data.daily);

    return {
        icon: weatherCodeToIcon(weatherCode),
        currentTemp,
        minTemp: data.daily?.temperature_2m_min?.[0] ?? null,
        maxTemp: data.daily?.temperature_2m_max?.[0] ?? null,
        forecast,
    };
}

function parseForecast(
    daily?: WeatherApiResponse['daily']
): DailyForecast[] | null {
    if (
        !daily ||
        !Array.isArray(daily.time)
    ) {
        return null;
    }

    return daily.time.map((date: string, idx: number) => ({
        date,
        icon: weatherCodeToIcon(daily.weathercode?.[idx]),
        highTemp: daily.temperature_2m_max?.[idx] ?? null,
        lowTemp: daily.temperature_2m_min?.[idx] ?? null,
    }));
}
