import axios from "axios";

// Create Axios instance
const api = axios.create({
    baseURL: "https://fakestoreapi.com", // stable API
    timeout: 5000,
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        // Example: Attach token
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log("🚀 Request:", config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        console.log("✅ Response:", response);
        return response;
    },
    (error) => {
        console.error("❌ API Error:", error.message);

        // Global error handling
        if (error.response?.status === 401) {
            alert("Unauthorized! Please login.");
        }

        return Promise.reject(error);
    }
);

export default api;