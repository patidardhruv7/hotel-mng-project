import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchReservations,
  deleteReservation,
} from "../redux/reservationSlice";

export default function ReservationList() {
  const dispatch = useDispatch();
  const { reservations, loading, error } = useSelector(
    (state) => state.reservations
  );
  const { rooms } = useSelector((state) => state.rooms);

  useEffect(() => {
    dispatch(fetchReservations());
  }, [dispatch]);

  const handleCancel = (id) => {
    if (window.confirm("Cancel this reservation?")) {
      dispatch(deleteReservation(id));
    }
  };

  const getRoomName = (id) => {
    const room = rooms.find((r) => r.id === parseInt(id));
    return room ? room.name : "Unknown";
  };

  return (
    <div className="container mt-4">
      <h2>My Reservations</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Room</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res.id}>
                <td>{getRoomName(res.roomId)}</td>
                <td>{res.checkIn}</td>
                <td>{res.checkOut}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleCancel(res.id)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
