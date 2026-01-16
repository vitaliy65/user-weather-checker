import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { castToUserDetails, createEmptyWeather, createUserWithWeather, weatherCodeToIcon } from './utils/userUtils';
import { RandomUserApiResponse } from '@/types/user';

export const MAX_USERS_PER_LOAD = 8;

type UserLocation = {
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

type UsersState = {
    users: UserWithWeather[];
    loading: boolean;
    error: string | null;
    selectedUser: UserWithWeather | null;
};

const initialState: UsersState = {
    users: [],
    loading: false,
    error: null,
    selectedUser: null,
};

// Async thunk to get users from randomuser.me
export const getUsers = createAsyncThunk<
    UserWithWeather[],
    number | undefined,
    { state: { users: UsersState }; rejectValue: string }
>(
    'users/getUsers',
    async (numUsers = MAX_USERS_PER_LOAD, { rejectWithValue, dispatch, getState }) => {
        try {
            const res = await fetch(`https://randomuser.me/api/?results=${numUsers}`);
            if (!res.ok) {
                return rejectWithValue('Failed to fetch users');
            }
            const data = await res.json() as RandomUserApiResponse;
            // Prepare user info and weather requests in parallel
            const userWeatherPromises = data.results.map(async (user) => {
                const userId = user.login?.uuid || user.email;
                const userDetails = castToUserDetails(user);
                const latitude = user.location.coordinates.latitude;
                const longitude = user.location.coordinates.longitude;

                // weather fetch in parallel for each user
                const weatherThunk = await dispatch(getWeather({ userId, latitude, longitude }));
                let weather: WeatherInfo = createEmptyWeather();

                if (getWeather.fulfilled.match(weatherThunk)) {
                    weather = weatherThunk.payload.weather;
                }

                return createUserWithWeather(userDetails, weather, userId);
            });

            const usersArr = await Promise.all(userWeatherPromises);

            // Filter out duplicates based on existing users
            const existingUsers = getState().users.users;
            const existingUserIds = new Set(existingUsers.map((u: UserWithWeather) => u.userId));
            const newUnique = usersArr.filter((u: UserWithWeather) => !existingUserIds.has(u.userId));
            return newUnique;
        } catch {
            return rejectWithValue('Fetch error');
        }
    }
);

export const fetchMoreUsers = createAsyncThunk<
    UserWithWeather[],
    number | undefined,
    { state: { users: UsersState }; rejectValue: string }
>(
    'users/fetchMoreUsers',
    async (numUsers = MAX_USERS_PER_LOAD, { rejectWithValue, dispatch }) => {
        try {
            const getUsersResult = await dispatch(getUsers(numUsers));

            if (getUsers.fulfilled.match(getUsersResult)) {
                return getUsersResult.payload;
            } else {
                return rejectWithValue('Failed to fetch more users');
            }
        } catch {
            return rejectWithValue('Fetch error');
        }
    }
);

export const getWeather = createAsyncThunk<
    { userId: string; weather: WeatherInfo },
    { userId: string; latitude: string; longitude: string },
    { rejectValue: string }
>(
    'users/getWeather',
    async ({ userId, latitude, longitude }, { rejectWithValue }) => {
        try {
            const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
            const res = await fetch(apiUrl);
            if (!res.ok) {
                return rejectWithValue('Weather fetch failed');
            }
            const data = await res.json();

            // Current
            const weatherCode: number | undefined = data.current_weather?.weathercode;
            const currentTemp: number | null = data.current_weather?.temperature ?? null;
            // Daily
            let forecast: DailyForecast[] | null = null;
            if (
                data.daily &&
                Array.isArray(data.daily.time) &&
                Array.isArray(data.daily.weathercode) &&
                Array.isArray(data.daily.temperature_2m_max) &&
                Array.isArray(data.daily.temperature_2m_min)
            ) {
                forecast = data.daily.time.map((date: string, idx: number) => ({
                    date,
                    icon: weatherCodeToIcon(data.daily.weathercode[idx]),
                    highTemp: data.daily.temperature_2m_max[idx] ?? null,
                    lowTemp: data.daily.temperature_2m_min[idx] ?? null,
                }));
            }

            const weather: WeatherInfo = {
                icon: weatherCodeToIcon(weatherCode),
                currentTemp,
                minTemp: data.daily?.temperature_2m_min?.[0] ?? null,
                maxTemp: data.daily?.temperature_2m_max?.[0] ?? null,
                forecast,
            };

            return { userId, weather };
        } catch {
            return rejectWithValue('Weather fetch error');
        }
    }
);

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        getUserById: (state, action: PayloadAction<string>) => {
            const user = state.users.find(u => u.userId === action.payload);
            state.selectedUser = user || null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.users = [...state.users, ...action.payload];
                console.log("total users: ", state.users.length)
            })
            .addCase(getUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Unknown error';
            });
        builder
            .addCase(fetchMoreUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMoreUsers.fulfilled, (state) => {
                state.loading = false;
                state.error = null;
            })
            .addCase(fetchMoreUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Unknown error';
            });
    }
});

export const { getUserById } = usersSlice.actions;
export default usersSlice.reducer;
