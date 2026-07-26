import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaBuilding,
  FaClock,
  FaMoneyBillWave,
  FaStar,
} from "react-icons/fa";

function OpportunityCard({ opportunity }) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-lg
      hover:shadow-2xl
      transition-all
      duration-300
      hover:-translate-y-2
      overflow-hidden
      border
      border-slate-200
      "
    >
      {/* Header */}

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white">

        <div className="flex justify-between items-start">

          <div>

            <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">

              FEATURED

            </span>

            <h2 className="text-2xl font-bold mt-4">

              {opportunity.title}

            </h2>

            <div className="flex items-center mt-3">

              <FaBuilding className="mr-2" />

              {opportunity.company}

            </div>

          </div>

          <div
            className="
            w-16
            h-16
            rounded-full
            bg-white
            text-blue-700
            flex
            justify-center
            items-center
            text-2xl
            font-bold
            "
          >
            {opportunity.company.charAt(0)}
          </div>

        </div>

      </div>

      {/* Body */}

      <div className="p-6">

        <div className="flex flex-wrap gap-3 mb-5">

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

            Remote

          </span>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

            {opportunity.domain}

          </span>

        </div>

        <div className="space-y-3">

          <div className="flex items-center text-gray-600">

            <FaMapMarkerAlt className="mr-3 text-red-500" />

            {opportunity.location}

          </div>

          <div className="flex items-center text-gray-600">

            <FaBriefcase className="mr-3 text-blue-600" />

            {opportunity.experience}

          </div>

          <div className="flex items-center text-gray-600">

            <FaMoneyBillWave className="mr-3 text-green-600" />

            ₹3–6 LPA

          </div>

          <div className="flex items-center text-gray-600">

            <FaClock className="mr-3 text-orange-500" />

            Posted Today

          </div>

        </div>

        <p className="text-gray-600 mt-6 leading-7">

          {opportunity.description.length > 120
            ? opportunity.description.substring(0, 120) + "..."
            : opportunity.description}

        </p>

        <div className="flex gap-3 mt-8">

          <Link
            to={`/opportunity/${opportunity._id}`}
            className="flex-1"
          >
            <button
              className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3
              rounded-xl
              font-semibold
              "
            >
              View Details
            </button>
          </Link>

          <Link
            to={`/apply/${opportunity._id}`}
            className="flex-1"
          >
            <button
              className="
              w-full
              bg-green-600
              hover:bg-green-700
              text-white
              py-3
              rounded-xl
              font-semibold
              "
            >
              Apply
            </button>
          </Link>

        </div>

        <div className="flex justify-end mt-5">

          <FaStar className="text-yellow-400 text-xl cursor-pointer hover:scale-125 transition" />

        </div>

      </div>

    </div>
  );
}

export default OpportunityCard;