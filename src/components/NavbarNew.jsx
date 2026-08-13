import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function NavbarNew() {
  const navigate = useNavigate();

  const getSavedUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch (error) {
      return null;
    }
  };

  const [savedUser, setSavedUser] = useState(getSavedUser());

  const isLoggedIn = savedUser?.isLoggedIn === true;

  /* =====================================================
     LISTEN FOR LOGIN / LOGOUT / PROFILE UPDATES
  ===================================================== */

  useEffect(() => {
    const handleUserUpdated = () => {
      setSavedUser(getSavedUser());
    };

    window.addEventListener("userUpdated", handleUserUpdated);

    return () => {
      window.removeEventListener("userUpdated", handleUserUpdated);
    };
  }, []);

  /* =====================================================
     GET USER INITIALS
  ===================================================== */

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  /* =====================================================
     LOGOUT
  ===================================================== */

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) {
      return;
    }

    const user = getSavedUser() || {};

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...user,
        isLoggedIn: false,
      })
    );

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* =================================================
              LOGO
          ================================================== */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xl shadow-md">
              🩺
            </div>

            <div>

              <h1 className="text-xl font-bold text-gray-900">
                MediCare
              </h1>

              <p className="text-xs text-gray-500">
                Healthcare Platform
              </p>

            </div>

          </Link>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <div className="hidden md:flex items-center gap-7">

            <Link
              to="/"
              className="text-gray-600 font-medium hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/doctors"
              className="text-gray-600 font-medium hover:text-blue-600 transition"
            >
              Doctors
            </Link>

            {isLoggedIn && (
              <>

                <Link
                  to="/appointments"
                  className="text-gray-600 font-medium hover:text-blue-600 transition"
                >
                  Appointments
                </Link>

                <Link
                  to="/dashboard"
                  className="text-gray-600 font-medium hover:text-blue-600 transition"
                >
                  Dashboard
                </Link>

                <Link
                  to="/profile"
                  className="text-gray-600 font-medium hover:text-blue-600 transition"
                >
                  Profile
                </Link>

              </>
            )}

          </div>


          {/* =================================================
              DESKTOP USER AREA
          ================================================== */}

          <div className="hidden md:flex items-center gap-4">

            {/* NOT LOGGED IN */}

            {!isLoggedIn ? (
              <>

                <Link
                  to="/login"
                  className="text-gray-700 font-semibold hover:text-blue-600 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  Create Account
                </Link>

              </>
            ) : (

              /* LOGGED IN */

              <>

                {/* USER PROFILE */}

                <Link
                  to="/profile"
                  className="flex items-center gap-3 hover:bg-gray-50 rounded-xl px-3 py-2 transition"
                >

                  {/* Avatar */}

                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    {getInitials(savedUser?.name)}
                  </div>


                  {/* User Name */}

                  <div>

                    <p className="text-sm font-semibold text-gray-900">
                      {savedUser?.name || "User"}
                    </p>

                    <p className="text-xs text-gray-500">
                      View Profile
                    </p>

                  </div>

                </Link>


                {/* LOGOUT */}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-red-600 font-semibold hover:text-red-700 transition"
                >
                  Logout
                </button>

              </>

            )}

          </div>


          {/* =================================================
              MOBILE NAVIGATION
          ================================================== */}

          <div className="md:hidden">

            <Link
              to={isLoggedIn ? "/dashboard" : "/login"}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold"
            >
              {isLoggedIn ? "Dashboard" : "Login"}
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default NavbarNew;