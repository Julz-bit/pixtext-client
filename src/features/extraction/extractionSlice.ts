import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface ExtractionItem {
  _id: string;
  filename: string;
  text: string;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface ExtractionResponse {
  data: ExtractionItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ExtractionState {
  items: ExtractionItem[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: ExtractionState = {
  items: [],
  loading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
};

// Async thunk for fetching extraction list
export const fetchExtractions = createAsyncThunk<
  ExtractionResponse,
  { page?: number; limit?: number } | void
>("extraction/fetchExtractions", async (params) => {
  const page = params?.page ?? 1;
  const limit = params?.limit ?? 10;

  const res = await axios.get<ExtractionResponse>(
    `${API_URL}/extracted-text?page=${page}&limit=${limit}`
  );
  return res.data;
});

// Upload file for extraction
export const uploadExtraction = createAsyncThunk<
  void,
  File,
  { rejectValue: string }
>("extraction/uploadExtraction", async (file, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
 
    await axios.post(`${API_URL}/extracted-text/upload`, formData);
  } catch (error: any) {
    return rejectWithValue(error.response?.data || "Upload failed");
  }
});

const extractionSlice = createSlice({
  name: "extraction",
  initialState,
  reducers: {
    // Reducer for adding a new extraction (e.g. via WebSocket)
    addExtraction: (state, action: PayloadAction<ExtractionItem>) => {
      state.items.unshift(action.payload);
      state.total += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExtractions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExtractions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchExtractions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch extractions";
      })
      .addCase(uploadExtraction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadExtraction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(uploadExtraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Upload failed";
      });
  },
});

export const { addExtraction } = extractionSlice.actions;
export default extractionSlice.reducer;
