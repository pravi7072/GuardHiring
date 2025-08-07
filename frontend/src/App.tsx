import { Routes, Route, BrowserRouter} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RegisterBouncer from "./pages/RegisterBounser";
import AvailableBouncers from "./pages/AvailableBouncer";
import ProtectedRoute from "./ProtectedRoutes";
import ClientDashboard from "./pages/ClientDashboard";
import BouncerDashboard from "./pages/BouncerDashboard";
import CreateBooking from "./pages/CreateBookings";
import ClientBookings from "./pages/GetClientBookings";
import BouncerBookings from "./pages/GetBouncerBookings";
import Logout from "./pages/Logout";


const App = () => {
  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        <Route element={<ProtectedRoute allowedRoles={['CLIENT']} />}>
          <Route path="/client-dashboard" element={<ClientDashboard />} />
          <Route path="/available-bouncers" element={<AvailableBouncers />} />
          <Route path="/create-booking" element={<CreateBooking />} />
          <Route path="/client-bookings" element={<ClientBookings />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['BOUNCER']} />}>
          <Route path="/bouncer-dashboard" element={<BouncerDashboard />} />
          <Route path="/register-bouncer" element={<RegisterBouncer />} />
          <Route path="/bouncer-bookings" element={<BouncerBookings />} />
        </Route>
      </Routes>
  );
};


export default App;
