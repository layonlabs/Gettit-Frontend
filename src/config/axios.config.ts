import axios from 'axios';

export const axiosClient = axios.create({ baseURL: '/api/v1', timeout: 15_000, validateStatus: () => true });
