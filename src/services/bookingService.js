import api from './api';
export const slots = (date) => api.get('/bookings/slots', { params: { date } }).then(r => r.data.available);
export const create = (d) => api.post('/bookings', d).then(r => r.data);
export const mine = () => api.get('/bookings/my').then(r => r.data);
export const cancel = (id) => api.put(`/bookings/${id}/cancel`).then(r => r.data);
