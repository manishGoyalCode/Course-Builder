import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth';

export const login = async (data: any) => {
    return axios.post(`${API_URL}/login`, data);
};

export const signup = async (data: any) => {
    return axios.post(`${API_URL}/signup`, data);
};
