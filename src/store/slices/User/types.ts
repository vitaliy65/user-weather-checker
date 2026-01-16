export type UserLocation = {
    city: string | null;
    country: string | null;
};

export type UserDetails = {
    name: string | null;
    gender: string | null;
    profileImage: string | null;
    location: UserLocation;
    email: string | null;
};

export type DailyForecast = {
    date: string;        // '2024-05-06'
    icon: string | null; // ('sunny', 'cloudy', 'rainy')
    highTemp: number | null;
    lowTemp: number | null;
};

export type WeatherInfo = {
    icon: string | null; // ('sunny', 'cloudy', 'rainy')
    currentTemp: number | null;
    minTemp: number | null;
    maxTemp: number | null;
    forecast: DailyForecast[] | null; // 7-day forecast
};

export type UserWithWeather = {
    userId: string;
    userDetails: UserDetails;
    weather: WeatherInfo;
};

export type UsersState = {
    users: UserWithWeather[];
    loading: boolean;
    error: string | null;
    selectedUser: UserWithWeather | null;
};
