import { Link } from "react-router-dom";

const BouncerDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Bouncer Dashboard</h1>
      <div className="mt-4">
        <Link to="/register-bouncer" className="block bg-blue-500 text-white p-3 rounded my-2">Register as Bouncer</Link>
        <Link to="/bouncer-bookings" className="block bg-green-500 text-white p-3 rounded my-2">View Client Bookings</Link>
        <Link to="/logout" className="block bg-green-500 text-white p-3 rounded my-2">Logout</Link>
      </div>
    </div>
  );
};

export default BouncerDashboard;
