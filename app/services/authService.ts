// app/services/authService.ts
import api from '@/lib/api';

export const login = async (credentials: any) => {
  // Appel vers le endpoint Spring Boot
  const response = await api.post('/auth/login', credentials); 
  
  // Stockage des tokens renvoyés par Spring Boot
  if (response.data.access_token) {
    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token);
  }
  return response.data;
};