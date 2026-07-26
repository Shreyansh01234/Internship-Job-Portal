import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBriefcase,
  FaBuilding,
  FaUsers,
  FaLaptopCode,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}

          <div>

            <span className="bg-blue-500 px-4 py-2 rounded-full text-sm font-semibold">
              🚀 India's Internship & Job Portal
            </span>

            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mt-8">
              Find Your Dream
              <br />
              Internship &
              <span className="text-yellow-300"> First Job</span>
            </h1>

            <p className="text-blue-100 text-lg mt-8 leading-8">
              Discover internship and job opportunities from top companies.
              Apply in one click and kickstart your professional career.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/"
                className="bg-white text-blue-700 px-7 py-4 rounded-xl font-bold hover:bg-blue-100 transition"
              >
                Browse Jobs
              </Link>

              <Link
                to="/admin/add"
                className="border border-white px-7 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-white hover:text-blue-700 transition"
              >
                Post Job
                <FaArrowRight />
              </Link>

            </div>

          </div>

          {/* Right Side */}

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
              <FaBriefcase className="text-blue-600 text-4xl mb-4" />
              <h2 className="text-3xl font-bold">120+</h2>
              <p>Live Opportunities</p>
            </div>

            <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
              <FaBuilding className="text-green-600 text-4xl mb-4" />
              <h2 className="text-3xl font-bold">50+</h2>
              <p>Top Companies</p>
            </div>

            <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
              <FaUsers className="text-purple-600 text-4xl mb-4" />
              <h2 className="text-3xl font-bold">500+</h2>
              <p>Applications</p>
            </div>

            <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
              <FaLaptopCode className="text-orange-500 text-4xl mb-4" />
              <h2 className="text-3xl font-bold">25+</h2>
              <p>Domains</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;