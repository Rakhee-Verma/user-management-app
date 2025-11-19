import axios from "axios";
import React, { useEffect, useState } from "react";

export const EditUserDetails = ({
  user,
  openDialog,
  setOpenDialog,
  onDataUpdated,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [modalError, setModalError] = useState("");

  // Load existing user data OR reset for new user
  useEffect(() => {
    if (user) {
      setFormData({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      });
    } else {
      setFormData({ id: "", name: "", email: "", phone: "" });
    }
    setErrors({});
    setModalError("");
  }, [user, openDialog]);

  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter user name";
    if (!formData.email.trim()) newErrors.email = "Please enter email";
    if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Please enter phone number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const apiUrl = "https://jsonplaceholder.typicode.com/users";
    try {
      setModalError("");
      // Update user details
      if (user) {
        // JSONPlaceholder cannot update users with id > 10
        if (user.id > 10) {
          onDataUpdated(formData, "update"); // Local update
          setOpenDialog(false);
          return;
        }
        //
        const response = await axios.put(`${apiUrl}/${user.id}`, formData);
        onDataUpdated(response.data, "update");
      }
      // ADD new user
      else {
        const response = await axios.post(apiUrl, formData);
        const newUser = {
          ...formData,
          id: Math.floor(Math.random() * 900) + 101,
        };
        onDataUpdated(newUser, "add");
      }
      setOpenDialog(false);
    } catch (error) {
      console.error("Error:", error);
      setModalError("Something went wrong. Please try again.");
    }
  };

  if (!openDialog) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center px-4 z-50"
      onClick={() => setOpenDialog(false)}
    >
      <div
        className="bg-white rounded-xl shadow-lg max-w-sm w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-center text-blue-700 mb-4">
          {user ? "Edit User" : "Add New User"}
        </h2>

        {modalError && <div className="mb-3 text-red-600">{modalError}</div>}

        <label className="font-medium">User Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full border px-3 py-2 rounded mt-1 mb-1"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <label className="font-medium mt-3">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full border px-3 py-2 rounded mt-1 mb-1"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <label className="font-medium mt-3">Phone Number</label>
        <input
          type="text"
          value={formData.phone}
          onChange={(e) => {
            const onlyNumbers = e.target.value.replace(/\D/g, "").slice(0, 10);
            setFormData({ ...formData, phone: onlyNumbers });
          }}
          className="w-full border px-3 py-2 rounded mt-1 mb-1"
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

        <div className="flex justify-between mt-5">
          <button
            onClick={() => setOpenDialog(false)}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Close
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded font-semibold"
          >
            {user ? "Update" : "Add User"}
          </button>
        </div>
      </div>
    </div>
  );
};
