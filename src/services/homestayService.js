import api from './api';
const homestayService = {
  list: async (params = {}) => (await api.get('/homestays', { params })).data,
  get: async (id) => (await api.get(`/homestays/${id}`)).data,
  create: async (data) => (await api.post('/homestays', data)).data,
  update: async (id, data) => (await api.put(`/homestays/${id}`, data)).data,
  remove: async (id) => (await api.delete(`/homestays/${id}`)).data,
};
export default homestayService;
