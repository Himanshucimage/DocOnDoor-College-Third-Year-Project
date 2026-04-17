import { jwtDecode } from 'jwt-decode';
export const getUserFromToken = () => {
  const token = localStorage.getItem('token');
  if (token) {
    try {
        const decoded = jwtDecode(token);
        return decoded;
    } catch (err) {
      console.error("Token decode error:", err);
      return null;
    }
  }
  return null;
};
