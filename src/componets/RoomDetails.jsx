import React from "react";

export default function RoomDetails({ room }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{room.name}</h5>
        <p className="card-text">Type: {room.type}</p>
        <p className="card-text">Price: ${room.price}</p>
        <p className="card-text">
          Availability:{" "}
          {room.availability ? (
            <span className="text-success">Available</span>
          ) : (
            <span className="text-danger">Booked</span>
          )}
        </p>
        <p className="card-text">Features: {room.features.join(", ")}</p>
      </div>
    </div>
  );
}
