"use client"

import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/redux"
import { fetchShipmentStats } from "../store/slices/shipmentSlice"
import { Package, Users, TrendingUp, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"

export default function AdminDashboardPage() {
  const dispatch = useAppDispatch()
  const { stats, isLoading } = useAppSelector((state) => state.shipments)

  useEffect(() => {
    dispatch(fetchShipmentStats())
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
      change: "+12%",
      changeType: "increase",
    },
    {
      title: "Active Users",
      value: "1,234", // This would come from a separate API call
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
      change: "+5%",
      changeType: "increase",
    },
    {
      title: "In Transit",
      value: stats?.byStatus?.IN_TRANSIT || 0,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      change: "+8%",
      changeType: "increase",
    },
    {
      title: "Pending",
      value: stats?.byStatus?.PENDING || 0,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      change: "-3%",
      changeType: "decrease",
    },
  ]

  const statusBreakdown = [
    {
      status: "Delivered",
      count: stats?.byStatus?.DELIVERED || 0,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      status: "In Transit",
      count: stats?.byStatus?.IN_TRANSIT || 0,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      status: "Pending",
      count: stats?.byStatus?.PENDING || 0,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      status: "Cancelled",
      count: stats?.byStatus?.CANCELLED || 0,
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">System overview and key metrics for courier operations.</p>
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
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <div className="flex items-center">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <span
                        className={`ml-2 text-sm font-medium ${
                          stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Breakdown */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900">Shipment Status Breakdown</h2>
          </div>
          <div className="card-content">
            <div className="space-y-4">
              {statusBreakdown.map((item, index) => {
                const Icon = item.icon
                const total = stats?.total || 1
                const percentage = ((item.count / total) * 100).toFixed(1)
                return (
                  <div key={index} className={`p-4 rounded-lg ${item.bgColor}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Icon className={`h-5 w-5 ${item.color} mr-3`} />
                        <span className="text-sm font-medium text-gray-900">{item.status}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900">{item.count}</span>
                        <span className="text-sm text-gray-600 ml-2">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          item.status === "Delivered"
                            ? "bg-green-500"
                            : item.status === "In Transit"
                              ? "bg-purple-500"
                              : item.status === "Pending"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* System Alerts */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900">System Alerts</h2>
          </div>
          <div className="card-content">
            <div className="space-y-4">
              <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Delayed Shipments</p>
                  <p className="text-sm text-yellow-700">3 shipments are running behind schedule</p>
                </div>
              </div>
              <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                <Package className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">High Volume Day</p>
                  <p className="text-sm text-blue-700">Today's shipment volume is 25% above average</p>
                </div>
              </div>
              <div className="flex items-start p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">System Status</p>
                  <p className="text-sm text-green-700">All systems operational</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Package className="h-6 w-6 text-primary-600 mb-2" />
              <h3 className="text-sm font-medium text-gray-900">Manage Shipments</h3>
              <p className="text-sm text-gray-600">View and update all shipments</p>
            </button>
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="h-6 w-6 text-primary-600 mb-2" />
              <h3 className="text-sm font-medium text-gray-900">User Management</h3>
              <p className="text-sm text-gray-600">Manage user accounts and permissions</p>
            </button>
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <TrendingUp className="h-6 w-6 text-primary-600 mb-2" />
              <h3 className="text-sm font-medium text-gray-900">Analytics</h3>
              <p className="text-sm text-gray-600">View detailed reports and analytics</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
