import api from './api';
const bookingService = {
  create: async (data) => (await api.post('/bookings', data)).data,
  list: async () => (await api.get('/bookings')).data,
  cancel: async (id) => (await api.patch(`/bookings/${id}/cancel`)).data,
  updateStatus: async (id, status) => (await api.patch(`/bookings/${id}/status`, { status })).data,
};
export default bookingService;
