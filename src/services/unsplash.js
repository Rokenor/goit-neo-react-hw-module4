import axios from 'axios';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const unsplashApi = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    'Accept-Version': 'v1',
    Authorization: `Client-ID ${ACCESS_KEY}`,
  },
});

export const PER_PAGE = 12;

export async function searchImages(query, page = 1) {
  const { data } = await unsplashApi.get('/search/photos', {
    params: {
      query,
      page,
      per_page: PER_PAGE,
      orientation: 'landscape',
    },
  });

  return data;
}
