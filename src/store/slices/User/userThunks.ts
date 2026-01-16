import { createAsyncThunk } from '@reduxjs/toolkit';
import { RandomUserApiResponse } from '@/types/user';
import { UserWithWeather, UsersState } from './types';
import { castToUserDetails, createEmptyWeather, createUserWithWeather } from './utils/userUtils';
import { parseWeatherData } from './utils/weatherUtils';
import { MAX_USERS_PER_LOAD, API_ENDPOINTS } from './constants';

/**
 * Gets the weather forecast for a user by coordinates
 */
export const getWeather = createAsyncThunk<
    { userId: string; weather: import('./types').WeatherInfo },
    { userId: string; latitude: string; longitude: string },
    { rejectValue: string }
>(
    'users/getWeather',
    async ({ userId, latitude, longitude }, { rejectWithValue }) => {
        try {
            const apiUrl = `${API_ENDPOINTS.OPEN_METEO}?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
            const res = await fetch(apiUrl);

            if (!res.ok) {
                return rejectWithValue('Weather fetch failed');
            }

            const data = await res.json();
            const weather = parseWeatherData(data);

            return { userId, weather };
        } catch {
            return rejectWithValue('Weather fetch error');
        }
    }
);

/**
 * Fetches users along with their weather data
 */
export const getUsers = createAsyncThunk<
    UserWithWeather[],
    number | undefined,
    { state: { users: UsersState }; rejectValue: string }
>(
    'users/getUsers',
    async (numUsers = MAX_USERS_PER_LOAD, { rejectWithValue, dispatch, getState }) => {
        try {
            const res = await fetch(`${API_ENDPOINTS.RANDOM_USER}?results=${numUsers}`);

            if (!res.ok) {
                return rejectWithValue('Failed to fetch users');
            }

            const data = await res.json() as RandomUserApiResponse;

            const userWeatherPromises = data.results.map(async (user) => {
                const userId = user.login?.uuid || user.email;
                const userDetails = castToUserDetails(user);
                const latitude = user.location.coordinates.latitude;
                const longitude = user.location.coordinates.longitude;

                const weatherThunk = await dispatch(getWeather({ userId, latitude, longitude }));
                let weather = createEmptyWeather();

                if (getWeather.fulfilled.match(weatherThunk)) {
                    weather = weatherThunk.payload.weather;
                }

                return createUserWithWeather(userDetails, weather, userId);
            });

            const usersArr = await Promise.all(userWeatherPromises);

            const existingUsers = getState().users.users;
            const existingUserIds = new Set(existingUsers.map((u: UserWithWeather) => u.userId));
            const newUnique = usersArr.filter((u: UserWithWeather) => !existingUserIds.has(u.userId));

            return newUnique;
        } catch {
            return rejectWithValue('Fetch error');
        }
    }
);

/**
 * Loads additional users
 */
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
