import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UsersState } from './types';
import { getUsers, fetchMoreUsers } from './userThunks';

export type {
    UserLocation,
    UserDetails,
    DailyForecast,
    WeatherInfo,
    UserWithWeather,
} from './types';

export { MAX_USERS_PER_LOAD } from './constants';
export { getUsers, fetchMoreUsers, getWeather } from './userThunks';

const initialState: UsersState = {
    users: [],
    loading: false,
    error: null,
    selectedUser: null,
};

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
            // getUsers handlers
            .addCase(getUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.users = [...state.users, ...action.payload];
                console.log("total users: ", state.users.length);
            })
            .addCase(getUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Unknown error';
            })
            // fetch more users handlers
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
