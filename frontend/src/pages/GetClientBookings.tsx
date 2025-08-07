import axios from "axios";
import { useEffect, useState } from "react";

interface Booking {
  id: string;
  bouncerId: string;
  startTime: string;
  endTime: string;
  status: string;
}

const ClientBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/bookings/client", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(response.data);
      } catch (error) {
        setError("Failed to fetch bookings.");
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

      {error && <p className="text-red-500">{error}</p>}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <ul className="space-y-4">
          {bookings.map((booking) => (
            <li key={booking.id} className="p-4 bg-white shadow rounded">
              <p><strong>Bouncer ID:</strong> {booking.bouncerId}</p>
              <p><strong>Start Time:</strong> {new Date(booking.startTime).toLocaleString()}</p>
              <p><strong>End Time:</strong> {new Date(booking.endTime).toLocaleString()}</p>
              <p><strong>Status:</strong> {booking.status}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ClientBookings;
