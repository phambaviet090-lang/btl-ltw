import { createSlice } from '@reduxjs/toolkit';
import { staysData } from '../../data/staysData';

const savedStays = JSON.parse(localStorage.getItem('nestly_admin_stays') || 'null');
const initialList =
  Array.isArray(savedStays) && savedStays.length >= staysData.length
    ? savedStays
    : staysData;

const initialState = {
  list: initialList,
  favorites: JSON.parse(localStorage.getItem('nestly_favorites') || '[]'),
};

const homestaySlice = createSlice({
  name: 'homestays',
  initialState,
  reducers: {
    setHomestays: (state, action) => { state.list = action.payload; },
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
      if (state.favorites.some((item) => String(item) === String(id))) {
        state.favorites = state.favorites.filter((item) => String(item) !== String(id));
      } else {
        state.favorites.push(id);
      }
      localStorage.setItem('nestly_favorites', JSON.stringify(state.favorites));
    },
  },
});

export const { setHomestays, addHomestay, deleteHomestay, toggleFavorite } = homestaySlice.actions;
export default homestaySlice.reducer;