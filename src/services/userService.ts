
import { auth } from '../config/firebase';
import { apiRequest } from './apiService';

export const getMyProfile = async () => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('User is not logged in.');
  }

  const token = await user.getIdToken();

  return apiRequest('/users/me', {
    method: 'GET',
  }, token);
};
