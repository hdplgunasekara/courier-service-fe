"use client"

import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useAppDispatch, useAppSelector } from "../hooks/redux"
import { createShipment, clearError } from "../store/slices/shipmentSlice"
import { Package, ArrowLeft, Send } from "lucide-react"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"
import type { CreateShipmentData } from "../types"

export default function CreateShipmentPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user } = useAppSelector((state) => state.auth)
  const { isLoading, error } = useAppSelector((state) => state.shipments)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreateShipmentData>()

  const weight = watch("weight")

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const onSubmit = async (data: CreateShipmentData) => {
    try {
      const result : any = await dispatch(createShipment(data)).unwrap()
      toast.success("Shipment created successfully!")
      navigate(`/shipments/${result.shipment.id}`)
    } catch (error) {
      // Error is handled by the effect above
    }
  }

  const estimatedCost = weight ? Math.max(10, Number.parseFloat(weight) * 2.5).toFixed(2) : "0.00"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate(-1)} className="btn-outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Shipment</h1>
          <p className="text-gray-600">Fill in the details to create a new shipment.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Sender Information */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-lg font-semibold text-gray-900">Sender Information</h2>
              </div>
              <div className="card-content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" value={user?.name || ""} disabled className="input bg-gray-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="text" value={user?.phone || ""} disabled className="input bg-gray-50" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea value={user?.address || ""} disabled className="input bg-gray-50" rows={2} />
                  </div>
                </div>
              </div>
            </div>

            {/* Recipient Information */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-lg font-semibold text-gray-900">Recipient Information</h2>
              </div>
              <div className="card-content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="recipientName" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      {...register("recipientName", {
                        required: "Recipient name is required",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters",
                        },
                      })}
                      type="text"
                      className="input"
                      placeholder="Enter recipient's full name"
                    />
                    {errors.recipientName && (
                      <p className="mt-1 text-sm text-red-600">{errors.recipientName.message}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="recipientAddress" className="block text-sm font-medium text-gray-700 mb-1">
                      Delivery Address *
                    </label>
                    <textarea
                      {...register("recipientAddress", {
                        required: "Recipient address is required",
                        minLength: {
                          value: 10,
                          message: "Address must be at least 10 characters",
                        },
                      })}
                      className="input"
                      rows={3}
                      placeholder="Enter complete delivery address"
                    />
                    {errors.recipientAddress && (
                      <p className="mt-1 text-sm text-red-600">{errors.recipientAddress.message}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Package Information */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-lg font-semibold text-gray-900">Package Information</h2>
              </div>
              <div className="card-content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
                      Weight (kg) *
                    </label>
                    <input
                      {...register("weight", {
                        required: "Weight is required",
                        min: {
                          value: 0.1,
                          message: "Weight must be at least 0.1 kg",
                        },
                        max: {
                          value: 1000,
                          message: "Weight cannot exceed 1000 kg",
                        },
                      })}
                      type="number"
                      step="0.1"
                      className="input"
                      placeholder="0.0"
                    />
                    {errors.weight && <p className="mt-1 text-sm text-red-600">{errors.weight.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="dimensions" className="block text-sm font-medium text-gray-700 mb-1">
                      Dimensions (L×W×H) *
                    </label>
                    <input
                      {...register("dimensions", {
                        required: "Dimensions are required",
                        minLength: {
                          value: 5,
                          message: "Please provide valid dimensions",
                        },
                      })}
                      type="text"
                      className="input"
                      placeholder="e.g., 30x20x15 cm"
                    />
                    {errors.dimensions && <p className="mt-1 text-sm text-red-600">{errors.dimensions.message}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Package Description *
                    </label>
                    <textarea
                      {...register("description", {
                        required: "Package description is required",
                        minLength: {
                          value: 5,
                          message: "Description must be at least 5 characters",
                        },
                      })}
                      className="input"
                      rows={3}
                      placeholder="Describe the contents of your package"
                    />
                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="estimatedDelivery" className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Delivery Date
                    </label>
                    <input
                      {...register("estimatedDelivery")}
                      type="date"
                      className="input"
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? <LoadingSpinner size="sm" className="mr-2" /> : <Send className="h-4 w-4 mr-2" />}
                Create Shipment
              </button>
            </div>
          </form>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="card sticky top-6">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-gray-900">Shipment Summary</h2>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                <div className="flex items-center justify-center p-4 bg-primary-50 rounded-lg">
                  <Package className="h-8 w-8 text-primary-600" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Base Rate:</span>
                    <span className="font-medium">$10.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Weight Charge:</span>
                    <span className="font-medium">
                      ${weight ? (Number.parseFloat(weight) * 2.5).toFixed(2) : "0.00"}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="text-base font-medium text-gray-900">Estimated Cost:</span>
                      <span className="text-lg font-bold text-primary-600">${estimatedCost}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Delivery Options</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Standard: 2-3 business days</li>
                    <li>• Express: 1-2 business days</li>
                    <li>• Same Day: Available in select areas</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-1">Need Help?</h4>
                  <p className="text-xs text-blue-700">
                    Contact our support team for assistance with packaging or delivery options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
