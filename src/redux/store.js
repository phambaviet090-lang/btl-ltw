import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import homestayReducer from './slices/homestaySlice';
import bookingReducer from './slices/bookingSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        homestays: homestayReducer,
        bookings: bookingReducer,
    },
});
