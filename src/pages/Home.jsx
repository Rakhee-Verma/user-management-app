import React, { useState, useEffect } from "react";
import axios from "axios";
import { EditUserDetails } from "../components/EditUserDetails";
import { Spinner } from "../components/Spinner";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const url = "https://jsonplaceholder.typicode.com/users";
  const navigate = useNavigate();

  // Fetch All users
  const fetchUsers = async () => {
    try {
      setError("");
      setLoading(true);
      const response = await axios.get(url);
      setUsers(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Edit user details
  const handleEditButton = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  // Delete user details
  const handleDeleteButton = async ( id) => {

    try {
      setError("");
      await axios.delete(`${url}/${id}`); 
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete user. Please try again.");
    }
  };

  // Handle update/add in UI manually
  const handleDataUpdated = (data, action) => {
    if (action === "add") {
      setUsers((prev) => [...prev, data]);
    }
    if (action === "update") {
      setUsers((prev) =>
        prev.map((u) => (u.id === data.id ? { ...u, ...data } : u))
      );
    }
  };

  // add new user
  const handleAddDetails = () => {
    setSelectedUser(null);
    setOpenDialog(true);
  };

  if (loading) return <Spinner />;

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="flex justify-between mb-2">
        <h1 className="text-xl md:text-2xl font-bold mb-4 text-center md:text-left text-sm">
          User List
        </h1>
        <button
          className="bg-blue-900 text-white border-1 rounded-sm px-2"
          onClick={handleAddDetails}
        >
          Add new user
        </button>
      </div>

      {error && (
        <div className="mb-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Desktop/Table View */}
      <div className="hidden md:block">
        <table className="min-w-full border-collapse bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-blue-900 text-xl ">
              <th className="border border-black p-3 text-left text-white">
                Name
              </th>
              <th className="border border-black p-3 text-left text-white">
                Email
              </th>
              <th className="border border-black p-3 text-left text-white">
                Phone
              </th>
              <th className="border border-black p-3 text-center text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-gray-50"
    
              >
                <td className="border p-3">
                  <button className="text-left w-full">{user.name}</button>
                </td>
                <td className="border p-3">{user.email}</td>
                <td className="border p-3">{user.phone}</td>
                <td className="border p-3 text-center flex justify-center gap-2">
                  <button
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    onClick={() => navigate(`/users/${user.id}`)}
                  >
                    View
                  </button>

                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    onClick={() => handleEditButton(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    onClick={() => handleDeleteButton(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {users?.map((user) => (
          <div key={user.id} className="bg-white p-4 rounded-lg shadow border">
            <p className="text-lg font-bold">
              <span
                className="text-left w-full"
              >
                {user.name}
              </span>
            </p>
            <div className="mt-1 text-sm">
              <p>
                <span className="font-semibold">Email: </span>
                {user.email}
              </p>
              <p>
                <span className="font-semibold">Phone: </span>
                {user.phone}
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                onClick={() => navigate(`/users/${user.id}`)}
              >
                View
              </button>

              <button
                className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                onClick={() => handleEditButton(user)}
              >
                Edit
              </button>

              <button
                className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600"
                onClick={() => handleDeleteButton(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <EditUserDetails
        user={selectedUser}
        setOpenDialog={setOpenDialog}
        openDialog={openDialog}
        onDataUpdated={handleDataUpdated}
      />
    </div>
  );
};
