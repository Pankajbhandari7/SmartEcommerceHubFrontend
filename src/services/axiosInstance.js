import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

// REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const res = await axios.post(
        "https://smartecommercehub.onrender.com/api/auth/refresh",
        {},
        { withCredentials: true }
      );

      localStorage.setItem("token", res.data.token);

      originalRequest.headers.Authorization =
        `Bearer ${res.data.token}`;

      return axiosInstance(originalRequest);
    }

    return Promise.reject(err);
  }
);

export default axiosInstance;