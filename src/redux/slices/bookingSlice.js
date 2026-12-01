import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    list: JSON.parse(localStorage.getItem('nestly_bookings') || '[]'),
};

const bookingSlice = createSlice({
    name: 'bookings',
    initialState,
    reducers: {
        addBooking: (state, action) => {
            state.list.unshift(action.payload);
            localStorage.setItem('nestly_bookings', JSON.stringify(state.list));
        },
        updateBookingStatus: (state, action) => {
            const { code, status } = action.payload;
            state.list = state.list.map((b) =>
                b.code === code ? { ...b, status } : b
            );
            localStorage.setItem('nestly_bookings', JSON.stringify(state.list));
        },
    },
});

export const { addBooking, updateBookingStatus } = bookingSlice.actions;
export default bookingSlice.reducer;
