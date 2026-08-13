import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const getSavedUser = () => {
    try {
      return (
        JSON.parse(localStorage.getItem("user")) || {}
      );
    } catch (error) {
      return {};
    }
  };

  const savedUser = getSavedUser();

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: savedUser.name || "",
    email: savedUser.email || "",
    phone: savedUser.phone || "",
    address: savedUser.address || "",
  });

  const [message, setMessage] = useState("");

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    const currentUser = getSavedUser();

    const updatedUser = {
      ...currentUser,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      isLoggedIn: true,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    window.dispatchEvent(
      new Event("userUpdated")
    );

    setIsEditing(false);
    setMessage(
      "Profile updated successfully."
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleCancel = () => {
    const currentUser = getSavedUser();

    setFormData({
      name: currentUser.name || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      address: currentUser.address || "",
    });

    setIsEditing(false);
    setMessage("");
  };

  const handleLogout = () => {
    const user = getSavedUser();

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...user,
        isLoggedIn: false,
      })
    );

    window.dispatchEvent(
      new Event("userUpdated")
    );

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">

      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your personal information and account settings.
          </p>

        </div>


        {/* Success Message */}
        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-5 py-3 rounded-xl">
            {message}
          </div>
        )}


        <div className="grid lg:grid-cols-3 gap-8">

          {/* Profile Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 h-fit">

            <div className="flex flex-col items-center text-center">

              {/* Avatar */}
              <div className="w-28 h-28 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold">
                {getInitials(formData.name)}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-5">
                {formData.name || "User"}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {formData.email ||
                  "No email available"}
              </p>

              <span className="mt-4 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                Patient
              </span>

            </div>


            <div className="border-t border-gray-100 mt-7 pt-6 space-y-4">

              <button
                onClick={() =>
                  navigate("/appointments")
                }
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition"
              >
                📅 My Appointments
              </button>

              <button
                onClick={() =>
                  navigate("/dashboard")
                }
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition"
              >
                📊 Dashboard
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 font-medium transition"
              >
                ↪ Logout
              </button>

            </div>

          </div>


          {/* Profile Information */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

            <div className="flex items-center justify-between mb-8">

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update your account information.
                </p>

              </div>


              {!isEditing && (
                <button
                  onClick={() =>
                    setIsEditing(true)
                  }
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  Edit Profile
                </button>
              )}

            </div>


            <form
              onSubmit={handleSave}
              className="space-y-6"
            >

              {/* Name */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${
                    isEditing
                      ? "border-gray-300 focus:ring-2 focus:ring-blue-500"
                      : "border-gray-200 bg-gray-50 text-gray-600"
                  }`}
                />

              </div>


              {/* Email */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${
                    isEditing
                      ? "border-gray-300 focus:ring-2 focus:ring-blue-500"
                      : "border-gray-200 bg-gray-50 text-gray-600"
                  }`}
                />

              </div>


              {/* Phone */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${
                    isEditing
                      ? "border-gray-300 focus:ring-2 focus:ring-blue-500"
                      : "border-gray-200 bg-gray-50 text-gray-600"
                  }`}
                />

              </div>


              {/* Address */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
                  placeholder="Enter your address"
                  className={`w-full border rounded-xl px-4 py-3 outline-none resize-none transition ${
                    isEditing
                      ? "border-gray-300 focus:ring-2 focus:ring-blue-500"
                      : "border-gray-200 bg-gray-50 text-gray-600"
                  }`}
                />

              </div>


              {/* Buttons */}
              {isEditing && (
                <div className="flex gap-4 pt-3">

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    Save Changes
                  </button>

                </div>
              )}

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;