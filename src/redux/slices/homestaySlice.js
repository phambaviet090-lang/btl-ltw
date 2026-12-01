import { createSlice } from '@reduxjs/toolkit';
import { staysData } from '../../data/staysData';

const savedStays = JSON.parse(localStorage.getItem('nestly_admin_stays') || 'null');
const initialList =
    savedStays && savedStays.length >= staysData.length ? savedStays : staysData;

const initialState = {
    list: initialList,
    favorites: JSON.parse(localStorage.getItem('nestly_favorites') || '[]'),
};

const homestaySlice = createSlice({
    name: 'homestays',
    initialState,
    reducers: {
        addHomestay: (state, action) => {
            state.list.unshift(action.payload);
            localStorage.setItem('nestly_admin_stays', JSON.stringify(state.list));
        },
        deleteHomestay: (state, action) => {
            state.list = state.list.filter((item) => item.id !== action.payload);
            localStorage.setItem('nestly_admin_stays', JSON.stringify(state.list));
        },
        toggleFavorite: (state, action) => {
            const id = action.payload;
            if (state.favorites.includes(id)) {
                state.favorites = state.favorites.filter((item) => item !== id);
            } else {
                state.favorites.push(id);
            }
            localStorage.setItem('nestly_favorites', JSON.stringify(state.favorites));
        },
    },
});

export const { addHomestay, deleteHomestay, toggleFavorite } = homestaySlice.actions;
export default homestaySlice.reducer;