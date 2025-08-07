import axios from "axios";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const CreateBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const bouncerId = queryParams.get("bouncerId");

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleBooking = async () => {
    if (!startTime || !endTime) {
      console.error("Please provide both start and end time!");
      return;
    }
  
    try {
      const token = localStorage.getItem("token");
  
      // Convert to ISO DateTime format for Prisma
      const formattedStartTime = new Date(startTime).toISOString();
      const formattedEndTime = new Date(endTime).toISOString();
  
      await axios.post(
        "http://localhost:3000/bookings/create",
        { bouncerId, startTime: formattedStartTime, endTime: formattedEndTime },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Booking successful");
        navigate("/Client-Bookings");
      });
  
      setTimeout(() => navigate("/client-dashboard"), 2000);
    } catch (error) {
      console.error("Failed to create booking. Try again.");
    }
  };
  

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-96 p-6 bg-white shadow-md rounded">
        <h2 className="text-xl font-bold mb-4">Create Booking</h2>
        <p className="mb-2"><strong>Bouncer ID:</strong> {bouncerId}</p>

        <label className="block">Start Time:</label>
        <input
          type="datetime-local"
          className="w-full p-2 border my-2"
          onChange={(e) => setStartTime(e.target.value)}
        />

        <label className="block">End Time:</label>
        <input
          type="datetime-local"
          className="w-full p-2 border my-2"
          onChange={(e) => setEndTime(e.target.value)}
        />

        <button onClick={handleBooking} className="w-full bg-blue-600 text-white p-2 rounded">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default CreateBooking;
