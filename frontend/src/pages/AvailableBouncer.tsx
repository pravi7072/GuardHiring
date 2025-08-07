import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Bouncer {
  id: string;
  user: { name: string };
  experience: number;
  location: string;
  available: boolean;
}

const AvailableBouncers = () => {
  const [bouncers, setBouncers] = useState<Bouncer[]>([]);
  const [error, setError] = useState<string>('');
  const navigate=useNavigate()
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:3000/bouncers/available",{ headers: { Authorization: `Bearer ${token}` }})
      .then((response) => setBouncers(response.data))
      .catch(() => setError('Failed to load available bouncers'));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Available Bouncers</h2>
      {error && <p className="text-red-500">{error}</p>}
      <ul className="space-y-4">
        {bouncers.map((bouncer) => (
          <li key={bouncer.id} className="p-4 bg-white shadow rounded">
            <p><strong>Name:</strong> {bouncer.user.name}</p>
            <p><strong>Experience:</strong> {bouncer.experience} years</p>
            <p><strong>Location:</strong> {bouncer.location}</p>
            <p><strong>Status:</strong> {bouncer.available ? 'Available' : 'Not Available'}</p>
            <button onClick={() => navigate(`/create-booking?bouncerId=${bouncer.id}`)} className="bg-green-600 text-white p-2 rounded">Book Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AvailableBouncers;
