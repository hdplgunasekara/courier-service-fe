"use client";

import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  fetchShipmentById,
  clearCurrentShipment,
  deleteShipment,
} from "../store/slices/shipmentSlice";
import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  Calendar,
  Weight,
  Ruler,
  FileText,
  Truck,
} from "lucide-react";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  formatDateTime,
  formatTrackingNumber,
  getStatusColor,
  getStatusLabel,
  formatWeight,
} from "../utils/formatters";
import { ShipmentStatus } from "../types";
import toast from "react-hot-toast";
import UpdateShipmentModal from "@/components/UpdateShipmentModal";

export default function ShipmentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentShipment, isLoading, error } = useAppSelector(
    (state) => state.shipments
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchShipmentById(id));
    }
    // return () => {
    // dispatch(clearCurrentShipment());
    // };
  }, [id, dispatch]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const handleDeleteShipment = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this shipment?")) {
      const res = await dispatch(deleteShipment(id));
      if (res?.payload) {
        toast.success("Shipment deleted successfully!");
        navigate("/shipments");
      }
    }
  };

  if (error || !currentShipment) {
    return (
      <div className="text-center py-8">
        <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Shipment not found
        </h3>
        <p className="text-gray-600 mb-4">
          The shipment you're looking for doesn't exist or you don't have access
          to it.
        </p>
        <button onClick={() => navigate(-1)} className="btn-primary">
          Go Back
        </button>
      </div>
    );
  }

  const getStatusIcon = (status: ShipmentStatus) => {
    switch (status) {
      case ShipmentStatus.DELIVERED:
        return "✅";
      case ShipmentStatus.CANCELLED:
        return "❌";
      case ShipmentStatus.IN_TRANSIT:
        return "🚛";
      case ShipmentStatus.OUT_FOR_DELIVERY:
        return "🚚";
      case ShipmentStatus.PICKED_UP:
        return "📦";
      default:
        return "⏳";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate(-1)} className="btn-outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Shipment {formatTrackingNumber(currentShipment.trackingNumber)}
          </h1>
          <div className="flex items-center space-x-4 mt-1">
            <span
              className={`${getStatusColor(currentShipment.status)} text-lg`}
            >
              {getStatusLabel(currentShipment.status)}
            </span>
            <span className="text-sm text-gray-500">
              Created {formatDateTime(currentShipment.createdAt)}
            </span>
          </div>
        </div>
        <Link
          to={`/track?number=${currentShipment.trackingNumber}`}
          className="btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Truck className="h-4 w-4 mr-2" />
          Public Tracking
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipment Overview */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-gray-900">
                Shipment Overview
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sender */}
                <div>
                  <div className="flex items-center mb-3">
                    <User className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-sm font-medium text-gray-900">
                      Sender
                    </h3>
                  </div>
                  <div className="pl-7">
                    <p className="text-sm font-medium text-gray-900">
                      {currentShipment.senderName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {currentShipment.senderAddress}
                    </p>
                  </div>
                </div>

                {/* Recipient */}
                <div>
                  <div className="flex items-center mb-3">
                    <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-sm font-medium text-gray-900">
                      Recipient
                    </h3>
                  </div>
                  <div className="pl-7">
                    <p className="text-sm font-medium text-gray-900">
                      {currentShipment.recipientName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {currentShipment.recipientAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-gray-900">
                Package Details
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center mb-2">
                    <Weight className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">
                      Weight
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 pl-6">
                    {formatWeight(currentShipment.weight)}
                  </p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <Ruler className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">
                      Dimensions
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 pl-6">
                    {currentShipment.dimensions}
                  </p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <FileText className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">
                      Description
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 pl-6">
                    {currentShipment.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking History */}
          {currentShipment.trackingHistory &&
            currentShipment.trackingHistory.length > 0 && (
              <div className="card">
                <div className="card-header">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Tracking History
                  </h2>
                </div>
                <div className="card-content">
                  <div className="flow-root">
                    <ul className="-mb-8">
                      {currentShipment.trackingHistory.map((entry, index) => {
                        const isLast =
                          index === currentShipment.trackingHistory!.length - 1;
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
                                  <span className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center ring-8 ring-white text-white text-sm">
                                    {getStatusIcon(entry.status)}
                                  </span>
                                </div>
                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">
                                      {getStatusLabel(entry.status)}
                                    </p>
                                    {entry.description && (
                                      <p className="text-sm text-gray-600">
                                        {entry.description}
                                      </p>
                                    )}
                                    {entry.location && (
                                      <div className="flex items-center mt-1">
                                        <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                                        <span className="text-xs text-gray-500">
                                          {entry.location}
                                        </span>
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
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Status Card */}
            <div className="card">
              <div className="card-content">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    {getStatusIcon(currentShipment.status)}
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">
                    {getStatusLabel(currentShipment.status)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Last updated {formatDateTime(currentShipment.updatedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">
                  Delivery Information
                </h3>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Created
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatDateTime(currentShipment.createdAt)}
                      </p>
                    </div>
                  </div>
                  {currentShipment.estimatedDelivery && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Estimated Delivery
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDateTime(currentShipment.estimatedDelivery)}
                        </p>
                      </div>
                    </div>
                  )}
                  {currentShipment.actualDelivery && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-green-500 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-green-900">
                          Delivered
                        </p>
                        <p className="text-sm text-green-600">
                          {formatDateTime(currentShipment.actualDelivery)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="card">
              <div className="card-content">
                <div className="space-y-3">
                  <Link
                    to={`/track?number=${currentShipment.trackingNumber}`}
                    className="btn-outline w-full"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Public Tracking Page{" "}
                  </Link>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        currentShipment.trackingNumber
                      );
                      toast.success("Tracking number copied");
                    }}
                    className="btn-secondary w-full"
                  >
                    Copy Tracking Number
                  </button>

                  <div className="flex items-center justify-center gap-2">
                    <UpdateShipmentModal
                      status={currentShipment?.status}
                      shipmentId={currentShipment?.id}
                    >
                      <button className="btn-primary w-full">Update</button>
                    </UpdateShipmentModal>

                    <button
                      className="btn-danger w-full"
                      onClick={() => handleDeleteShipment(currentShipment?.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
