import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../redux/roomSlice";
import RoomDetails from "./RoomDetails";

export default function RoomList() {
  const dispatch = useDispatch();
  const { rooms, loading, error } = useSelector((state) => state.rooms);

  // Sorting & Filtering
  const [sortType, setSortType] = useState("");
  const [filterFeature, setFilterFeature] = useState("");

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const sortedRooms = [...rooms].sort((a, b) => {
    if (sortType === "priceAsc") return a.price - b.price;
    if (sortType === "priceDesc") return b.price - a.price;
    if (sortType === "availability") return b.availability - a.availability;
    return 0;
  });

  const filteredRooms = filterFeature
    ? sortedRooms.filter((room) => room.features.includes(filterFeature))
    : sortedRooms;

  return (
    <div className="container mt-4">
      <h2>Rooms</h2>

      <div className="row mb-3">
        <div className="col-md-3">
          <select
            className="form-select"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="priceAsc">Price Ascending</option>
            <option value="priceDesc">Price Descending</option>
            <option value="availability">Availability</option>
          </select>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={filterFeature}
            onChange={(e) => setFilterFeature(e.target.value)}
          >
            <option value="">Filter Feature</option>
            <option value="AC">AC</option>
            <option value="TV">TV</option>
            <option value="Wifi">Wifi</option>
            <option value="Mini Bar">Mini Bar</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : (
        <div className="row">
          {filteredRooms.map((room) => (
            <div key={room.id} className="col-md-4">
              <RoomDetails room={room} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
