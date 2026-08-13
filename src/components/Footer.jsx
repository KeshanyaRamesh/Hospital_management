import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-xl shadow-lg">
                🩺
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  MediCare
                </h2>

                <p className="text-xs text-gray-400">
                  Healthcare Platform
                </p>
              </div>
            </Link>

            <p className="text-gray-400 leading-relaxed mt-5">
              Making healthcare simpler by connecting
              patients with trusted healthcare professionals
              and convenient appointment services.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 mt-5">

              <Link
                to="/"
                className="text-gray-400 hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/doctors"
                className="text-gray-400 hover:text-white transition"
              >
                Find a Doctor
              </Link>

              <Link
                to="/appointments"
                className="text-gray-400 hover:text-white transition"
              >
                My Appointments
              </Link>

              <Link
                to="/dashboard"
                className="text-gray-400 hover:text-white transition"
              >
                Dashboard
              </Link>

            </div>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-lg font-semibold">
              Services
            </h3>

            <div className="flex flex-col gap-3 mt-5">

              <span className="text-gray-400">
                🩺 Doctor Consultation
              </span>

              <span className="text-gray-400">
                📅 Online Appointment Booking
              </span>

              <span className="text-gray-400">
                🔍 Doctor Search
              </span>

              <span className="text-gray-400">
                📋 Appointment Management
              </span>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-lg font-semibold">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 mt-5">

              <p className="text-gray-400">
                📍 Colombo, Sri Lanka
              </p>

              <p className="text-gray-400">
                📞 +94 11 234 5678
              </p>

              <p className="text-gray-400">
                ✉️ support@medicare.com
              </p>

              <p className="text-gray-400">
                🕐 Mon - Fri, 8:00 AM - 6:00 PM
              </p>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} MediCare. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">

            <button
              type="button"
              className="text-gray-500 hover:text-white transition"
            >
              Privacy Policy
            </button>

            <button
              type="button"
              className="text-gray-500 hover:text-white transition"
            >
              Terms of Service
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;