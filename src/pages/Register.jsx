import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must be at least 6 characters long."
      );
      return;
    }

    if (
      formData.password !== formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    const existingUser =
      JSON.parse(localStorage.getItem("user")) || null;

    if (
      existingUser &&
      existingUser.email === formData.email
    ) {
      setError(
        "An account with this email already exists."
      );
      return;
    }

    const user = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      isLoggedIn: false,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/login");
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-12 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">

        <div className="grid md:grid-cols-2">

          {/* Left Side */}
          <div className="hidden md:flex bg-gradient-to-br from-blue-600 to-cyan-500 text-white p-12 flex-col justify-center">

            <div className="text-6xl mb-6">
              🩺
            </div>

            <h1 className="text-4xl font-bold">
              Join MediCare
            </h1>

            <p className="text-blue-100 text-lg mt-5 leading-relaxed">
              Create your account and make managing
              your healthcare easier than ever.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="bg-white/20 rounded-xl p-3">
                  👨‍⚕️
                </div>

                <div>
                  <h3 className="font-semibold">
                    Find Trusted Doctors
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Explore qualified healthcare professionals.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 rounded-xl p-3">
                  📅
                </div>

                <div>
                  <h3 className="font-semibold">
                    Book Appointments
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Schedule appointments quickly and easily.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 rounded-xl p-3">
                  🔒
                </div>

                <div>
                  <h3 className="font-semibold">
                    Manage Your Profile
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Keep your healthcare information organized.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Register Form */}
          <div className="p-8 sm:p-12">

            <div className="text-center md:text-left">

              <div className="md:hidden text-5xl mb-5">
                🩺
              </div>

              <p className="text-blue-600 font-semibold">
                MEDICARE
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                Create your account
              </h2>

              <p className="text-gray-500 mt-2">
                Get started with MediCare today.
              </p>

            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mt-6 text-sm">
                ⚠️ {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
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
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  placeholder="you@example.com"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  placeholder="Enter your phone number"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />

              </div>

              {/* Password */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>

                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Password must be at least 6 characters.
                </p>

              </div>

              {/* Confirm Password */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword
                      ? "🙈"
                      : "👁️"}
                  </button>

                </div>

              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">

                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-4 h-4 mt-1 accent-blue-600"
                />

                <label
                  htmlFor="terms"
                  className="text-sm text-gray-600"
                >
                  I agree to the MediCare terms and
                  conditions.
                </label>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg"
              >
                Create Account
              </button>

            </form>

            {/* Login */}
            <div className="text-center mt-8">

              <p className="text-gray-500">
                Already have an account?{" "}

                <Link
                  to="/login"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Sign in
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;