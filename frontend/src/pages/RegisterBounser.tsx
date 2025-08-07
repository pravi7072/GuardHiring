import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const RegisterBouncer = () => {
  const [experience, setExperience] = useState<number>(0);
  const [location, setLocation] = useState<string>('');
  const navigate=useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem("token");
      axios.post("http://localhost:3000/bouncers/register",{experience, location},{ headers: { Authorization: `Bearer ${token}`} })
      .then(()=>{
        alert("Registration successfull");
        navigate("/bouncer-dashboard")
      })
    } catch (error) {
      console.error(error)
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Register as a Bouncer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Experience (Years):</label>
          <input
            type="number"
            value={experience}
            onChange={(e) => setExperience(Number(e.target.value))}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block">Location:</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-2 w-full"
            required
          />
        </div>
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterBouncer;
