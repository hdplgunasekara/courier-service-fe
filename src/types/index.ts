export interface User {
  id: string
  email: string
  name: string
  phone: string
  address: string
  role: "USER" | "ADMIN"
  createdAt: string
  updatedAt: string
}

export interface Shipment {
  id: string
  trackingNumber: string
  senderName: string
  senderAddress: string
  recipientName: string
  recipientAddress: string
  weight: number
  dimensions: string
  description: string
  status: ShipmentStatus
  estimatedDelivery: string | null
  actualDelivery: string | null
  userId: string
  createdAt: string
  updatedAt: string
  user?: {
    id: string
    name: string
    email: string
  }
  trackingHistory?: TrackingEntry[]
}

export interface TrackingEntry {
  id: string
  status: ShipmentStatus
  location?: string
  description?: string
  timestamp: string
}

export enum ShipmentStatus {
  PENDING = "PENDING",
  PICKED_UP = "PICKED_UP",
  IN_TRANSIT = "IN_TRANSIT",
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  phone: string
  address: string
}

export interface CreateShipmentData {
  recipientName: string
  recipientAddress: string
  weight: number
  dimensions: string
  description: string
  estimatedDelivery?: string
}

export interface ShipmentStats {
  total: number
  byStatus: Record<string, number>
  recent: Array<{
    id: string
    trackingNumber: string
    recipientName: string
    status: ShipmentStatus
    createdAt: string
  }>
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  error?: string
}
