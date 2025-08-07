import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/Auth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CLIENT");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await register(name, email, password, role); 

      if (role === "CLIENT") {
        navigate("/client-dashboard");
      } else if (role === "BOUNCER") {
        navigate("/bouncer-dashboard");
      }
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-96 p-6 bg-white shadow-md rounded">
        <h2 className="text-xl font-bold">Register</h2>
        <input
          className="w-full p-2 border my-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
        <select className="w-full p-2 border my-2" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="CLIENT">Client</option>
          <option value="BOUNCER">Bouncer</option>
        </select>
        <button onClick={handleRegister} className="w-full bg-green-600 text-white p-2 rounded">
          Register
        </button>
      </div>
    </div>
  );
};

export default Register;
