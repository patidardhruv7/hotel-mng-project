import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addReservation } from "../redux/reservationSlice";

export default function ReservationForm() {
  const { rooms } = useSelector((state) => state.rooms);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    roomId: "",
    checkIn: "",
    checkOut: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roomId || !form.checkIn || !form.checkOut) {
      alert("Please fill all fields");
      return;
    }
    dispatch(addReservation({ ...form, user: localStorage.getItem("user") }));
    setForm({ roomId: "", checkIn: "", checkOut: "" });
  };

  return (
    <div className="container mt-4">
      <h2>Make a Reservation</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Room</label>
          <select
            className="form-select"
            name="roomId"
            value={form.roomId}
            onChange={handleChange}
          >
            <option value="">Select Room</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} ({room.type})
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label>Check-In</label>
          <input
            type="date"
            className="form-control"
            name="checkIn"
            value={form.checkIn}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Check-Out</label>
          <input
            type="date"
            className="form-control"
            name="checkOut"
            value={form.checkOut}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Reserve
        </button>
      </form>
    </div>
  );
}
