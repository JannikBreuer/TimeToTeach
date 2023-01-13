import axios from 'axios';

// todo: Find a better way of providing a base url.
export const httpClient = axios.create({
  withCredentials: true,
  baseURL: 'https://localhost:44320/api',
  timeout: 10000,
});

// Todo: Use this method.
const attachAxiosInterceptors = () => {
  httpClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!axios.isAxiosError(error)) {
        return;
      }

      const { response, message, code } = error;

      if (code === 'ERR_CANCELED') {
        // aborted in useEffect cleanup
        return Promise.resolve({ status: 499 });
      }

      // use standard error message when the request did not complete
      if (!response) {
        console.error(message || 'Network error');

        return Promise.reject(error);
      }

      switch (response.status) {
        case 401:
          {
            console.log('unauthorized');
          }
          break;
        case 409: {
          console.log('conflict happend');
        }
      }

      return Promise.reject(error);
    },
  );
};

attachAxiosInterceptors();
