import axios from 'axios';
const API_KEY = '56849530-efb256dcdb458a1eb8b8e9822';
export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
  };

  return axios
    .get('https://pixabay.com/api/', { params })
    .then(response => response.data);
}
