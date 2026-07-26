import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaBuilding,
  FaExternalLinkAlt,
  FaArrowLeft,
} from "react-icons/fa";

function OpportunityDetails() {
  const { id } = useParams();

  const [opportunity, setOpportunity] = useState(null);

  useEffect(() => {
    fetchOpportunity();
  }, []);

  const fetchOpportunity = async () => {
    try {
      const response = await API.get(`/opportunities/${id}`);
      setOpportunity(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!opportunity) {
    return (
      <div className="text-center py-20 text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen py-12">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-10">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-4xl font-bold">
                {opportunity.title}
              </h1>

              <div className="flex items-center mt-4">

                <FaBuilding className="mr-3" />

                {opportunity.company}

              </div>

            </div>

            <div
              className="
              w-20
              h-20
              rounded-full
              bg-white
              text-blue-600
              flex
              justify-center
              items-center
              text-4xl
              font-bold
              "
            >
              {opportunity.company.charAt(0)}
            </div>

          </div>

        </div>

        {/* Content */}

        <div className="p-10">

          <div className="grid md:grid-cols-3 gap-6 mb-10">

            <div className="bg-slate-100 rounded-xl p-5">

              <FaMapMarkerAlt className="text-red-500 text-xl mb-2" />

              <p className="text-gray-500">Location</p>

              <h3 className="font-bold">
                {opportunity.location}
              </h3>

            </div>

            <div className="bg-slate-100 rounded-xl p-5">

              <FaBriefcase className="text-blue-600 text-xl mb-2" />

              <p className="text-gray-500">
                Experience
              </p>

              <h3 className="font-bold">
                {opportunity.experience}
              </h3>

            </div>

            <div className="bg-slate-100 rounded-xl p-5">

              <p className="text-gray-500">
                Domain
              </p>

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                {opportunity.domain}
              </span>

            </div>

          </div>

          {/* Description */}

          <h2 className="text-2xl font-bold mb-5">
            Job Description
          </h2>

          <p className="text-gray-600 leading-8">
            {opportunity.description}
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <Link to={`/apply/${opportunity._id}`}>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold">

                Apply Now

              </button>

            </Link>

            <a
              href={opportunity.applicationLink}
              target="_blank"
              rel="noreferrer"
            >

              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl flex items-center gap-3">

                Company Website

                <FaExternalLinkAlt />

              </button>

            </a>

            <Link to="/">

              <button className="border border-gray-300 px-8 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-100">

                <FaArrowLeft />

                Back

              </button>

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OpportunityDetails;