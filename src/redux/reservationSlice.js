import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch reservations
export const fetchReservations = createAsyncThunk(
  "reservations/fetchReservations",
  async () => {
    const res = await axios.get("http://localhost:5000/reservations");
    return res.data;
  }
);

// Add reservation
export const addReservation = createAsyncThunk(
  "reservations/addReservation",
  async (reservation) => {
    const res = await axios.post("http://localhost:5000/reservations", reservation);
    return res.data;
  }
);

// Update reservation
export const updateReservation = createAsyncThunk(
  "reservations/updateReservation",
  async ({ id, reservation }) => {
    const res = await axios.put(`http://localhost:5000/reservations/${id}`, reservation);
    return res.data;
  }
);

// Delete reservation
export const deleteReservation = createAsyncThunk(
  "reservations/deleteReservation",
  async (id) => {
    await axios.delete(`http://localhost:5000/reservations/${id}`);
    return id;
  }
);

const reservationSlice = createSlice({
  name: "reservations",
  initialState: { reservations: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (state) => { state.loading = true; })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.loading = false;
        state.reservations = action.payload;
      })
      .addCase(fetchReservations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addReservation.fulfilled, (state, action) => {
        state.reservations.push(action.payload);
      })
      .addCase(updateReservation.fulfilled, (state, action) => {
        const index = state.reservations.findIndex(r => r.id === action.payload.id);
        state.reservations[index] = action.payload;
      })
      .addCase(deleteReservation.fulfilled, (state, action) => {
        state.reservations = state.reservations.filter(r => r.id !== action.payload);
      });
  }
});

export default reservationSlice.reducer;
