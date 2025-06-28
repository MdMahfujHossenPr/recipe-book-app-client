import axios from "axios";

const useAxiosSecure = () => {
  const instance = axios.create({
    baseURL: "https://recipe-book-app-server-ecru.vercel.app",
  });

  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("recipe-access-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
};

export default useAxiosSecure;
