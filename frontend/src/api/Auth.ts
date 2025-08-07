import axios from 'axios';

const API_URL = 'http://localhost:3000/users';

export const login = async (email: string, password: string,role:string) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  const { token} = response.data;
  localStorage.setItem('token', token);
  localStorage.setItem('role', role); // Store role
  return response;
};

export const register = async (name: string, email: string, password: string, role: string) => {
  const response = await axios.post(`${API_URL}/register`, { name, email, password, role });
  const { token} = response.data;
  localStorage.setItem('token', token);
  localStorage.setItem('role', role); // Store role
  return response;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};
