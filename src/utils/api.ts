import { UserApiResponse } from '../types/user';
import { API_BASE_URL, RESULTS_PER_PAGE } from './constants';

export interface FetchUsersParams {
  page?: number;
  results?: number;
  gender?: 'male' | 'female';
}

export const fetchUsers = async (params: FetchUsersParams = {}): Promise<UserApiResponse> => {
  const { page = 1, results = RESULTS_PER_PAGE, gender } = params;
  
  const queryParams = new URLSearchParams({
    page: page.toString(),
    results: results.toString(),
  });

  if (!gender) {
    queryParams.append('seed', 'userdirectory');
  }

  if (gender) {
    queryParams.append('gender', gender);
  }

  const response = await fetch(`${API_BASE_URL}?${queryParams.toString()}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }

  const data: UserApiResponse = await response.json();
  return data;
};

