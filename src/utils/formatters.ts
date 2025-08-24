import { format, formatDistanceToNow } from "date-fns"
import { ShipmentStatus } from "../types"

export const formatDate = (date: string | Date) => {
  return format(new Date(date), "MMM dd, yyyy")
}

export const formatDateTime = (date: string | Date) => {
  return format(new Date(date), "MMM dd, yyyy 'at' h:mm a")
}

export const formatRelativeTime = (date: string | Date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export const formatTrackingNumber = (trackingNumber: string) => {
  if (trackingNumber.length >= 12) {
    return `${trackingNumber.slice(0, 2)}-${trackingNumber.slice(2, 10)}-${trackingNumber.slice(10)}`
  }
  return trackingNumber
}

export const getStatusColor = (status: ShipmentStatus) => {
  const colors = {
    [ShipmentStatus.PENDING]: "status-pending",
    [ShipmentStatus.PICKED_UP]: "status-picked-up",
    [ShipmentStatus.IN_TRANSIT]: "status-in-transit",
    [ShipmentStatus.OUT_FOR_DELIVERY]: "status-out-for-delivery",
    [ShipmentStatus.DELIVERED]: "status-delivered",
    [ShipmentStatus.CANCELLED]: "status-cancelled",
  }
  return colors[status] || "status-pending"
}

export const getStatusLabel = (status: ShipmentStatus) => {
  const labels = {
    [ShipmentStatus.PENDING]: "Pending Pickup",
    [ShipmentStatus.PICKED_UP]: "Picked Up",
    [ShipmentStatus.IN_TRANSIT]: "In Transit",
    [ShipmentStatus.OUT_FOR_DELIVERY]: "Out for Delivery",
    [ShipmentStatus.DELIVERED]: "Delivered",
    [ShipmentStatus.CANCELLED]: "Cancelled",
  }
  return labels[status] || "Unknown"
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export const formatWeight = (weight: number) => {
  return `${weight} kg`
}
