import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaFileAlt,
} from "react-icons/fa";

import API from "../services/api";

function ApplyForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeLink: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await API.post("/applications", {
        ...formData,
        opportunityId: id,
      });

      toast.success("Application Submitted Successfully!");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.log(error);
      toast.error("Application Submission Failed!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center py-10 px-4">

      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-2">
          Apply Now
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Complete the application form below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Name */}

          <div>

            <label className="font-medium">
              Full Name
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <FaUser className="text-gray-400" />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 outline-none"
              />

            </div>

          </div>

          {/* Email */}

          <div>

            <label className="font-medium">
              Email Address
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <FaEnvelope className="text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 outline-none"
              />

            </div>

          </div>

          {/* Phone */}

          <div>

            <label className="font-medium">
              Phone Number
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <FaPhone className="text-gray-400" />

              <input
                type="text"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-4 outline-none"
              />

            </div>

          </div>

          {/* Resume */}

          <div>

            <label className="font-medium">
              Resume Link
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <FaFileAlt className="text-gray-400" />

              <input
                type="text"
                name="resumeLink"
                placeholder="Paste Google Drive Resume Link"
                value={formData.resumeLink}
                onChange={handleChange}
                required
                className="w-full p-4 outline-none"
              />

            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-4
            rounded-xl
            font-semibold
            transition
            "
          >
            {loading
              ? "Submitting..."
              : "Submit Application"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyForm;