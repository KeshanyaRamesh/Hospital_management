import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  const [forgotMessage, setForgotMessage] =
    useState("");

  // ==========================================
  // CHECK IF ALREADY LOGGED IN
  // ==========================================
  useEffect(() => {
    const savedUser =
      JSON.parse(localStorage.getItem("user")) || null;

    if (savedUser?.isLoggedIn === true) {
      navigate("/dashboard", {
        replace: true,
      });
    }
  }, [navigate]);


  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setForgotMessage("");
  };


  // ==========================================
  // HANDLE LOGIN
  // ==========================================
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setForgotMessage("");

    const email =
      formData.email.trim().toLowerCase();

    const password = formData.password;

    // Get registered user
    const savedUser =
      JSON.parse(localStorage.getItem("user")) || null;

    // No registered account
    if (!savedUser) {
      setError(
        "No account found. Please create an account first."
      );
      return;
    }

    const savedEmail =
      savedUser.email?.trim().toLowerCase();

    // Check credentials
    if (
      email !== savedEmail ||
      password !== savedUser.password
    ) {
      setError(
        "Invalid email or password. Please try again."
      );
      return;
    }

    // Login successful
    const loggedInUser = {
      ...savedUser,
      isLoggedIn: true,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(loggedInUser)
    );

    // Tell Navbar that login state changed
    window.dispatchEvent(
      new Event("userUpdated")
    );

    // Go to dashboard
    navigate("/dashboard");
  };


  // ==========================================
  // FORGOT PASSWORD
  // ==========================================
  const handleForgotPassword = () => {
    const savedUser =
      JSON.parse(localStorage.getItem("user")) || null;

    if (!savedUser) {
      setForgotMessage(
        "No account found. Please create an account first."
      );
      return;
    }

    setForgotMessage(
      "Password recovery is not available in this demo version. Please use your registered password."
    );
  };


  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-12 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">

        <div className="grid md:grid-cols-2">

          {/* ======================================
              LEFT SIDE
          ======================================= */}
          <div className="hidden md:flex bg-gradient-to-br from-blue-600 to-cyan-500 text-white p-12 flex-col justify-center">

            <div className="text-6xl mb-6">
              🩺
            </div>

            <h1 className="text-4xl font-bold">
              Welcome Back
            </h1>

            <p className="text-blue-100 text-lg mt-5 leading-relaxed">
              Access your MediCare account and manage
              your healthcare appointments with ease.
            </p>

            <div className="mt-10 space-y-5">

              {/* Feature 1 */}
              <div className="flex items-center gap-4">

                <div className="bg-white/20 rounded-xl p-3">
                  📅
                </div>

                <div>
                  <h3 className="font-semibold">
                    Manage Appointments
                  </h3>

                  <p className="text-blue-100 text-sm">
                    View and manage your bookings.
                  </p>
                </div>

              </div>


              {/* Feature 2 */}
              <div className="flex items-center gap-4">

                <div className="bg-white/20 rounded-xl p-3">
                  👨‍⚕️
                </div>

                <div>
                  <h3 className="font-semibold">
                    Find Doctors
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Connect with qualified specialists.
                  </p>
                </div>

              </div>


              {/* Feature 3 */}
              <div className="flex items-center gap-4">

                <div className="bg-white/20 rounded-xl p-3">
                  🔒
                </div>

                <div>
                  <h3 className="font-semibold">
                    Secure Account
                  </h3>

                  <p className="text-blue-100 text-sm">
                    Your information stays protected.
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* ======================================
              LOGIN FORM
          ======================================= */}
          <div className="p-8 sm:p-12">

            <div className="text-center md:text-left">

              {/* Mobile Logo */}
              <div className="md:hidden text-5xl mb-5">
                🩺
              </div>

              <p className="text-blue-600 font-semibold">
                MEDICARE
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                Sign in to your account
              </h2>

              <p className="text-gray-500 mt-2">
                Welcome back! Please enter your details.
              </p>

            </div>


            {/* ==================================
                ERROR MESSAGE
            =================================== */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mt-6 text-sm">
                ⚠️ {error}
              </div>
            )}


            {/* ==================================
                FORGOT PASSWORD MESSAGE
            =================================== */}
            {forgotMessage && (
              <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-xl p-4 mt-6 text-sm">
                ℹ️ {forgotMessage}
              </div>
            )}


            {/* ==================================
                FORM
            =================================== */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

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
                  autoComplete="email"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />

              </div>


              {/* Password */}
              <div>

                <div className="flex justify-between items-center mb-2">

                  <label className="block text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Forgot password?
                  </button>

                </div>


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
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword
                      ? "🙈"
                      : "👁️"}
                  </button>

                </div>

              </div>


              {/* Remember Me */}
              <div className="flex items-center gap-2">

                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 accent-blue-600"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-gray-600"
                >
                  Remember me
                </label>

              </div>


              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg"
              >
                Sign In
              </button>

            </form>


            {/* ==================================
                REGISTER LINK
            =================================== */}
            <div className="text-center mt-8">

              <p className="text-gray-500">

                Don't have an account?{" "}

                <Link
                  to="/register"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Create an account
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;