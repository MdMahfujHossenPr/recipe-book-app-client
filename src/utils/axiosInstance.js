import axios from "axios";

const instance = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://recipe-book-app-server-ecru.vercel.app",
});

export default instance;
