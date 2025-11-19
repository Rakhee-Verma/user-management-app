import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Spinner } from "../components/Spinner";

export const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setError("");
        setLoading(true);
        const res = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        setUser(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load user details.");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <div className="p-4 text-red-600">{error}</div>;
  if (!user) return <div className="p-4">No user found.</div>;

  return (
    <div className="container mx-auto px-4 py-6 flex justify-center items-center flex-col">
      <button
        className="mb-4 text-xl border rounded-sm bg-blue-900 text-white px-4 py-1"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="  bg-white p-6 rounded shadow w-100">
        <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
        <p>
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-semibold">Website:</span> {user.website}
        </p>

        <div className="mt-4">
          <h3 className="font-semibold">Address</h3>
          <p>
            {user.address?.suite}, {user.address?.street}
          </p>
          <p>
            {user.address?.city} - {user.address?.zipcode}
          </p>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold">Company</h3>
          <p>{user.company?.name}</p>
          <p className="text-sm text-gray-600">{user.company?.catchPhrase}</p>
        </div>
      </div>
    </div>
  );
};
