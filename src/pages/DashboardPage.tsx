"use client"

import { useEffect } from "react"
import { Link } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../hooks/redux"
import { fetchShipmentStats, fetchShipments } from "../store/slices/shipmentSlice"
import { Package, Plus, TrendingUp, Clock, CheckCircle } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import { formatRelativeTime, getStatusColor, getStatusLabel } from "../utils/formatters"

export default function DashboardPage() {
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.auth)
  const { stats, shipments, isLoading } = useAppSelector((state) => state.shipments)

  useEffect(() => {
    dispatch(fetchShipmentStats())
    dispatch(fetchShipments({ limit: 5 }))
  }, [dispatch])

  if (isLoading && !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const statCards = [
    {
      title: "Total Shipments",
      value: stats?.total || 0,
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "In Transit",
      value: stats?.byStatus?.IN_TRANSIT || 0,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending",
      value: stats?.byStatus?.PENDING || 0,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Delivered",
      value: stats?.byStatus?.DELIVERED || 0,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600">Here's what's happening with your shipments today.</p>
        </div>
        <Link to="/shipments/create" className="btn-primary mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Create Shipment
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="card-content">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Shipments */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Shipments</h2>
            <Link to="/shipments" className="text-sm text-primary-600 hover:text-primary-500">
              View all
            </Link>
          </div>
        </div>
        <div className="card-content">
          {shipments.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No shipments yet</h3>
              <p className="text-gray-600 mb-4">Create your first shipment to get started.</p>
              <Link to="/shipments/create" className="btn-primary">
                <Plus className="h-4 w-4 mr-2" />
                Create Shipment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {shipments.slice(0, 5).map((shipment) => (
                <div
                  key={shipment.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <Package className="h-5 w-5 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{shipment.trackingNumber}</p>
                        <p className="text-sm text-gray-500 truncate">To: {shipment.recipientName}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`${getStatusColor(shipment.status)}`}>{getStatusLabel(shipment.status)}</span>
                    <span className="text-sm text-gray-500">{formatRelativeTime(shipment.createdAt)}</span>
                    <Link to={`/shipments/${shipment.id}`} className="text-sm text-primary-600 hover:text-primary-500">
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/shipments/create" className="card hover:shadow-md transition-shadow">
          <div className="card-content">
            <div className="flex items-center">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Plus className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">Create Shipment</h3>
                <p className="text-sm text-gray-600">Send a new package</p>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/track" className="card hover:shadow-md transition-shadow">
          <div className="card-content">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">Track Package</h3>
                <p className="text-sm text-gray-600">Find your shipment</p>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/shipments" className="card hover:shadow-md transition-shadow">
          <div className="card-content">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">View All</h3>
                <p className="text-sm text-gray-600">Manage shipments</p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
