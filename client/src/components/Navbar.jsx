import { Link, useLocation } from "react-router-dom";
import { FaBriefcase } from "react-icons/fa";

function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-700";

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <div className="bg-blue-600 text-white p-3 rounded-xl">

            <FaBriefcase className="text-xl" />

          </div>

          <div>

            <h1 className="text-2xl font-bold text-slate-800">
              CareerConnect
            </h1>

            <p className="text-xs text-gray-500">
              Internship & Job Portal
            </p>

          </div>

        </Link>

        {/* Menu */}

        <div className="hidden md:flex items-center gap-8">

          <Link
            to="/"
            className={`${isActive("/")} hover:text-blue-600 transition`}
          >
            Home
          </Link>

          <Link
            to="/admin"
            className={`${isActive("/admin")} hover:text-blue-600 transition`}
          >
            Dashboard
          </Link>

          <Link
            to="/admin/manage"
            className={`${isActive("/admin/manage")} hover:text-blue-600 transition`}
          >
            Jobs
          </Link>

          <Link
            to="/admin/applications"
            className={`${isActive("/admin/applications")} hover:text-blue-600 transition`}
          >
            Applications
          </Link>

        </div>

        {/* Button */}

        <Link to="/admin/add">

          <button
            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
            "
          >
            + Post Job
          </button>

        </Link>

      </div>

    </nav>
  );
}

export default Navbar;