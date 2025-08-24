"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../hooks/redux"
import { trackShipment, clearCurrentShipment, clearError } from "../store/slices/shipmentSlice"
import { Package, Search, MapPin, Clock, CheckCircle, XCircle, Truck } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import { formatDateTime, formatTrackingNumber, getStatusColor, getStatusLabel } from "../utils/formatters"
import toast from "react-hot-toast"
import { ShipmentStatus } from "../types"

export default function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [searchParams] = useSearchParams()
  const dispatch = useAppDispatch()
  const { currentShipment, isLoading, error } = useAppSelector((state) => state.shipments)

  useEffect(() => {
    const number = searchParams.get("number")
    if (number) {
      setTrackingNumber(number)
      handleTrack(number)
    }
    return () => {
      dispatch(clearCurrentShipment())
    }
  }, [searchParams, dispatch])

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleTrack = async (number?: string) => {
    const numberToTrack = number || trackingNumber.trim()
    if (!numberToTrack) {
      toast.error("Please enter a tracking number")
      return
    }

    try {
      await dispatch(trackShipment(numberToTrack)).unwrap()
    } catch (error) {
      // Error is handled by the effect above
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleTrack()
  }

  const getStatusIcon = (status: ShipmentStatus) => {
    switch (status) {
      case ShipmentStatus.PENDING:
        return Clock
      case ShipmentStatus.PICKED_UP:
        return Package
      case ShipmentStatus.IN_TRANSIT:
        return Truck
      case ShipmentStatus.OUT_FOR_DELIVERY:
        return Truck
      case ShipmentStatus.DELIVERED:
        return CheckCircle
      case ShipmentStatus.CANCELLED:
        return XCircle
      default:
        return Package
    }
  }

  const getProgressPercentage = (status: ShipmentStatus) => {
    switch (status) {
      case ShipmentStatus.PENDING:
        return 10
      case ShipmentStatus.PICKED_UP:
        return 30
      case ShipmentStatus.IN_TRANSIT:
        return 60
      case ShipmentStatus.OUT_FOR_DELIVERY:
        return 90
      case ShipmentStatus.DELIVERED:
        return 100
      case ShipmentStatus.CANCELLED:
        return 0
      default:
        return 0
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Package className="h-8 w-8 text-primary-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">Track Your Package</h1>
            </div>
            <p className="text-gray-600">Enter your tracking number to get real-time updates on your shipment.</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Form */}
        <div className="card mb-8">
          <div className="card-content">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number (e.g., CS202412011234)"
                  className="input w-full"
                />
              </div>
              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? <LoadingSpinner size="sm" className="mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                Track Package
              </button>
            </form>
          </div>
        </div>

        {/* Tracking Results */}
        {currentShipment && (
          <div className="space-y-6">
            {/* Shipment Overview */}
            <div className="card">
              <div className="card-header">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {formatTrackingNumber(currentShipment.trackingNumber)}
                    </h2>
                    <p className="text-sm text-gray-600">
                      From {currentShipment.senderName} to {currentShipment.recipientName}
                    </p>
                  </div>
                  <span className={`${getStatusColor(currentShipment.status)} text-lg`}>
                    {getStatusLabel(currentShipment.status)}
                  </span>
                </div>
              </div>
              <div className="card-content">
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-gray-600 mb-2">
                    <span>Order Placed</span>
                    <span>Delivered</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${getProgressPercentage(currentShipment.status)}%` }}
                    />
                  </div>
                </div>

                {/* Shipment Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Shipment Details</h3>
                    <dl className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Created:</dt>
                        <dd className="text-gray-900">{formatDateTime(currentShipment.createdAt)}</dd>
                      </div>
                      {currentShipment.estimatedDelivery && (
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Est. Delivery:</dt>
                          <dd className="text-gray-900">{formatDateTime(currentShipment.estimatedDelivery)}</dd>
                        </div>
                      )}
                      {currentShipment.actualDelivery && (
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Delivered:</dt>
                          <dd className="text-green-600 font-medium">
                            {formatDateTime(currentShipment.actualDelivery)}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Delivery Address</h3>
                    <p className="text-sm text-gray-600">{currentShipment.recipientAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking History */}
            {currentShipment.trackingHistory && currentShipment.trackingHistory.length > 0 && (
              <div className="card">
                <div className="card-header">
                  <h2 className="text-lg font-semibold text-gray-900">Tracking History</h2>
                </div>
                <div className="card-content">
                  <div className="flow-root">
                    <ul className="-mb-8">
                      {currentShipment.trackingHistory.map((entry, index) => {
                        const Icon = getStatusIcon(entry.status)
                        const isLast = index === currentShipment.trackingHistory!.length - 1
                        return (
                          <li key={entry.id}>
                            <div className="relative pb-8">
                              {!isLast && (
                                <span
                                  className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="relative flex space-x-3">
                                <div>
                                  <span
                                    className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                                      entry.status === ShipmentStatus.DELIVERED
                                        ? "bg-green-500"
                                        : entry.status === ShipmentStatus.CANCELLED
                                          ? "bg-red-500"
                                          : "bg-primary-500"
                                    }`}
                                  >
                                    <Icon className="h-4 w-4 text-white" />
                                  </span>
                                </div>
                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">{getStatusLabel(entry.status)}</p>
                                    {entry.description && <p className="text-sm text-gray-600">{entry.description}</p>}
                                    {entry.location && (
                                      <div className="flex items-center mt-1">
                                        <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                                        <span className="text-xs text-gray-500">{entry.location}</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                    {formatDateTime(entry.timestamp)}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Help Section */}
        <div className="card">
          <div className="card-content">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Need Help?</h3>
              <p className="text-gray-600 mb-4">
                If you have questions about your shipment or need assistance, we're here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+1-800-COURIER" className="btn-outline">
                  Call Support
                </a>
                <a href="mailto:support@courier.com" className="btn-outline">
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
