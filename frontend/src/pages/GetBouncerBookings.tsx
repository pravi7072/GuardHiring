import axios from "axios";
import { useEffect, useState } from "react";

interface Booking {
  id: string;
  clientId: string;
  startTime: string;
  endTime: string;
  status: string;
}

const BouncerBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(""); // Message for feedback
  const [loading, setLoading] = useState<string | null>(null); // Track which booking is being updated

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/bookings/bouncer", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(response.data);
      } catch (error) {
        setError("Failed to fetch bookings.");
      }
    };

    fetchBookings();
  }, []);

  const updateStatus = async (bookingId: string, newStatus: "APPROVED" | "REJECTED") => {
    setLoading(bookingId);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        "http://localhost:3000/bookings/status",
        { bookingId, status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update status in the frontend
      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === bookingId ? { ...booking, status: newStatus } : booking
        )
      );

      setMessage(`Booking has been ${newStatus.toLowerCase()} successfully!`);
    } catch (error) {
      setMessage("Failed to update booking status.");
    } finally {
      setLoading(null); // Reset loading state
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Bookings Received</h2>

      {error && <p className="text-red-500">{error}</p>}
      {message && <p className="text-green-500">{message}</p>}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <ul className="space-y-4">
          {bookings.map((booking) => (
            <li key={booking.id} className="p-4 bg-white shadow rounded">
              <p><strong>Client ID:</strong> {booking.clientId}</p>
              <p><strong>Start Time:</strong> {new Date(booking.startTime).toLocaleString()}</p>
              <p><strong>End Time:</strong> {new Date(booking.endTime).toLocaleString()}</p>
              <p><strong>Status:</strong> {booking.status}</p>

              {booking.status === "PENDING" && (
                <div className="mt-2">
                  <button
                    onClick={() => updateStatus(booking.id, "APPROVED")}
                    disabled={loading === booking.id}
                    className={`px-4 py-2 rounded mr-2 ${
                      loading === booking.id ? "bg-gray-400" : "bg-green-500 hover:bg-green-700"
                    } text-white`}
                  >
                    {loading === booking.id ? "Approving..." : "Approve"}
                  </button>

                  <button
                    onClick={() => updateStatus(booking.id, "REJECTED")}
                    disabled={loading === booking.id}
                    className={`px-4 py-2 rounded ${
                      loading === booking.id ? "bg-gray-400" : "bg-red-500 hover:bg-red-700"
                    } text-white`}
                  >
                    {loading === booking.id ? "Rejecting..." : "Reject"}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BouncerBookings;
