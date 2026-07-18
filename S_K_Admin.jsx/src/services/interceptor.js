import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://188.121.104.25:3001";



import { toast } from "react-hot-toast"


const axiosInstance = axios.create({
  baseURL,
  timeout: 15000,
})
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwt")

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    const status = error?.response?.status
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "خطای ناشناخته"

    // 🌐 Network error (internet cut)
    if (!error.response) {
      toast.error("❌ اینترنت یا سرور در دسترس نیست")
      return Promise.reject(error)
    }

    // 🔐 Unauthorized
    if (status === 401) {
      toast.error("🔐 توکن منقضی شده است")

      localStorage.removeItem("jwt")

      // optional redirect
      // window.location.href = "/login"
    }

    // 🚫 Forbidden
    else if (status === 403) {
      toast.error("⛔ دسترسی غیرمجاز")
    }

    // 💥 Server error
    else if (status >= 500) {
      toast.error("💥 خطای سرور، لطفاً بعداً تلاش کنید")
    }

    // ❌ Other errors
    else {
      toast.error(`❌ ${message}`)
    }

    return Promise.reject(error)
  }
)
export { axiosInstance }