import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/Auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response=await login(email, password,role); // Call API function
      if(!response){
        alert("Proble while login")
      }
      // Redirect based on role
      if (role === "CLIENT") {
        navigate("/client-dashboard");
      } else if (role === "BOUNCER") {
        navigate("/bouncer-dashboard");
      }
    } catch (error) {
      console.error("Invalid credentials!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-96 p-6 bg-white shadow-md rounded">
        <h2 className="text-xl font-bold">Login</h2>
        <input
          className="w-full p-2 border my-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full p-2 border my-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          className="w-full p-2 border my-2"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <button onClick={handleLogin} className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
