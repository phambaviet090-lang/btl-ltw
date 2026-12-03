import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    currentUser: null,
    isAuthenticated: false,
    status: 'idle',
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        loginStart: (state) => {
            state.status = 'loading';
            state.error = null;
        },

        loginSuccess: (state, action) => {
            state.currentUser = action.payload;
            state.isAuthenticated = true;
            state.status = 'succeeded';
            state.error = null;
        },

        registerSuccess: (state) => {
            state.status = 'succeeded';
            state.error = null;
        },

        updateProfileSuccess: (state, action) => {
            if (state.currentUser) {
                state.currentUser = {
                    ...state.currentUser,
                    ...action.payload,
                };
            }
        },

        logout: (state) => {
            state.currentUser = null;
            state.isAuthenticated = false;
            state.status = 'idle';
            state.error = null;
        },

        setAuthError: (state, action) => {
            state.status = 'failed';
            state.error = action.payload;
        },

        clearAuthError: (state) => {
            state.error = null;
            state.status = 'idle';
        },
    },
});

export const {
    loginStart,
    loginSuccess,
    registerSuccess,
    updateProfileSuccess,
    logout,
    setAuthError,
    clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;