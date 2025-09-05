import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./roomSlice";
import reservationReducer from "./reservationSlice";

const store = configureStore({
  reducer: {
    rooms: roomReducer,
    reservations: reservationReducer
  }
});

export default store;
