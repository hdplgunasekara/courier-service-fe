import axios from "axios";
import type {
  User,
  Shipment,
  LoginCredentials,
  RegisterData,
  CreateShipmentData,
  ShipmentStats,
  ApiResponse,
} from "../types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (
    credentials: LoginCredentials
  ): Promise<ApiResponse<{ user: User; token: string }>> =>
    api.post("/auth/login", credentials),

  register: (
    userData: RegisterData
  ): Promise<ApiResponse<{ user: User; token: string }>> =>
    api.post("/auth/register", userData),

  getMe: (): Promise<ApiResponse<{ user: User }>> => api.get("/auth/me"),
};

// Shipment API
export const shipmentAPI = {
  getShipments: (
    params: { page?: number; limit?: number } = {}
  ): Promise<
    ApiResponse<{
      shipments?: Shipment[];
      pagination?: any;
    }>
  > => api.get("/shipments", { params }),

  getShipment: (id: string): Promise<ApiResponse<{ shipment: Shipment }>> =>
    api.get(`/shipments/${id}`),

  createShipment: (
    data: CreateShipmentData
  ): Promise<ApiResponse<{ shipment: Shipment }>> =>
    api.post("/shipments", data),

  getStats: (): Promise<ApiResponse<{ stats: ShipmentStats }>> =>
    api.get("/shipments/stats"),

  searchShipments: (params: {
    q?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<
    ApiResponse<{
      shipments: Shipment[];
      pagination: any;
    }>
  > => api.get("/shipments/search", { params }),

  trackShipment: (
    trackingNumber: string
  ): Promise<ApiResponse<{ shipment: Shipment }>> =>
    api.get(`/shipments/track/${trackingNumber}`),

  updateShipmentStatus: (
    id: string,
    data: {
      status: string;
      location?: string;
      description?: string;
    }
  ): Promise<ApiResponse<{ shipment: Shipment }>> =>
    api.put(`/shipments/${id}/status`, data),

  getAllShipments: (
    params: { page?: number; limit?: number } = {}
  ): Promise<
    ApiResponse<{
      shipments: Shipment[];
      pagination: any;
    }>
  > => api.get("/shipments/all", { params }),

  bulkUpdateShipments: (data: {
    shipmentIds: string[];
    status: string;
    location?: string;
    description?: string;
  }): Promise<ApiResponse> => api.put("/shipments/bulk-update", data),

  deleteShipment: (id: string): Promise<ApiResponse<{ message: string }>> =>
    api.delete(`/shipments/${id}`),
};

// User API
export const userAPI = {
  getProfile: (): Promise<ApiResponse<{ user: User }>> =>
    api.get("/users/profile"),

  updateProfile: (data: {
    name?: string;
    phone?: string;
    address?: string;
  }): Promise<ApiResponse<{ user: User }>> => api.put("/users/profile", data),
};

export default api;
