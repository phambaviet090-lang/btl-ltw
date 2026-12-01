import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    currentUser: JSON.parse(localStorage.getItem('nestly_user') || 'null'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.currentUser = action.payload;
            localStorage.setItem('nestly_user', JSON.stringify(action.payload));
        },
        updateProfileSuccess: (state, action) => {
            state.currentUser = { ...state.currentUser, ...action.payload };
            localStorage.setItem('nestly_user', JSON.stringify(state.currentUser));
        },
        logout: (state) => {
            state.currentUser = null;
            localStorage.removeItem('nestly_user');
        },
    },
});

export const { loginSuccess, updateProfileSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
