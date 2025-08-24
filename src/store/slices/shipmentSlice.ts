import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { shipmentAPI } from "../../services/api";
import type { Shipment, CreateShipmentData, ShipmentStats } from "../../types";

interface ShipmentState {
  shipments: Shipment[];
  currentShipment: Shipment | null;
  stats: ShipmentStats | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
}

const initialState: ShipmentState = {
  shipments: [],
  currentShipment: null,
  stats: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  },
  isLoading: false,
  error: null,
  searchQuery: "",
  statusFilter: "ALL",
};

// Async thunks
export const fetchShipments = createAsyncThunk(
  "shipments/fetchShipments",
  async (
    params: { page?: number; limit?: number } = {},
    { rejectWithValue }
  ) => {
    try {
      const response = await shipmentAPI.getShipments(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shipments"
      );
    }
  }
);

export const fetchShipmentById = createAsyncThunk(
  "shipments/fetchShipmentById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await shipmentAPI.getShipment(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shipment"
      );
    }
  }
);

export const createShipment = createAsyncThunk(
  "shipments/createShipment",
  async (shipmentData: CreateShipmentData, { rejectWithValue }) => {
    try {
      const response = await shipmentAPI.createShipment(shipmentData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create shipment"
      );
    }
  }
);

export const fetchShipmentStats = createAsyncThunk(
  "shipments/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await shipmentAPI.getStats();
      console.log(response.data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch stats"
      );
    }
  }
);

export const searchShipments = createAsyncThunk(
  "shipments/searchShipments",
  async (
    params: {
      q?: string;
      status?: string;
      page?: number;
      limit?: number;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await shipmentAPI.searchShipments(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to search shipments"
      );
    }
  }
);

export const trackShipment = createAsyncThunk(
  "shipments/trackShipment",
  async (trackingNumber: string, { rejectWithValue }) => {
    try {
      const response = await shipmentAPI.trackShipment(trackingNumber);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to track shipment"
      );
    }
  }
);

export const deleteShipment = createAsyncThunk(
  "shipments/deleteShipment",
  async (id: string, { rejectWithValue }) => {
    try {
      await shipmentAPI.deleteShipment(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete shipment"
      );
    }
  }
);

export const updateShipmentStatus = createAsyncThunk(
  "shipments/updateShipmentStatus",
  async (
    {
      id,
      status,
      location,
      description,
    }: { id: string; status: string; location?: string; description?: string },
    { rejectWithValue }
  ) => {
    try {
      const response: any = await shipmentAPI.updateShipmentStatus(id, {
        status,
        location,
        description,
      });
      return response.data.data.shipment;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update shipment status"
      );
    }
  }
);

const shipmentSlice = createSlice({
  name: "shipments",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
    },
    clearCurrentShipment: (state) => {
      state.currentShipment = null;
    },
    updateShipmentInList: (state, action: PayloadAction<Shipment>) => {
      const index = state.shipments.findIndex(
        (s) => s.id === action.payload.id
      );
      if (index !== -1) {
        state.shipments[index] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Shipments
      .addCase(fetchShipments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchShipments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.shipments = action.payload?.data.shipments;
        state.pagination = action.payload?.data.pagination;
      })
      .addCase(fetchShipments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Single Shipment
      .addCase(fetchShipmentById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchShipmentById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentShipment = action.payload?.data.shipment;
      })
      .addCase(fetchShipmentById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Shipment
      .addCase(createShipment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createShipment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.shipments.unshift(action.payload?.data.shipment);
      })
      .addCase(createShipment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Stats
      .addCase(fetchShipmentStats.fulfilled, (state, action) => {
        state.stats = action.payload?.data.stats;
      })
      // Search Shipments
      .addCase(searchShipments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchShipments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.shipments = action.payload?.data.shipments;
        state.pagination = action.payload?.data.pagination;
      })
      .addCase(searchShipments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Track Shipment
      .addCase(trackShipment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(trackShipment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentShipment = action.payload?.data.shipment;
      })
      .addCase(trackShipment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteShipment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteShipment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.shipments = state.shipments.filter(
          (s) => s.id !== action.payload
        );
      })
      .addCase(deleteShipment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateShipmentStatus.pending, (state) => {
        state.error = null;
      })
      .addCase(updateShipmentStatus.fulfilled, (state, action) => {
        const index = state.shipments.findIndex(
          (s) => s.id === action.payload.id
        );
        if (index !== -1) {
          state.shipments[index] = action.payload;
        }
        if (state.currentShipment?.id === action.payload.id) {
          state.currentShipment = action.payload;
        }
      })
      .addCase(updateShipmentStatus.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const {
  clearError,
  setSearchQuery,
  setStatusFilter,
  clearCurrentShipment,
  updateShipmentInList,
} = shipmentSlice.actions;

export default shipmentSlice.reducer;
