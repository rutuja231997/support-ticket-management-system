import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      const requestUrl = error.config?.url || "";

      const isAuthRequest =
        requestUrl.includes("/auth/profile") ||
        requestUrl.includes("/auth/login") ||
        requestUrl.includes("/auth/signup");

      const isPublicPage =
        currentPath === "/login" || currentPath === "/signup";

      if (!isAuthRequest && !isPublicPage) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
