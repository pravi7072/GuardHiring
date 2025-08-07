import { Link } from "react-router-dom";

const ClientDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Client Dashboard</h1>
      <div className="mt-4">
        <Link to="/available-bouncers" className="block bg-blue-500 text-white p-3 rounded my-2">View Available Bouncers</Link>
        <Link to="/client-bookings" className="block bg-green-500 text-white p-3 rounded my-2">View My Bookings</Link>
        <Link to="/logout" className="block bg-green-500 text-white p-3 rounded my-2">Logout</Link>

      </div>
    </div>
  );
};

export default ClientDashboard;
