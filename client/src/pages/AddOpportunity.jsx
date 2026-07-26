import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Sidebar from "../components/admin/Sidebar";
import API from "../services/api";

function AddOpportunity() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    domain: "",
    location: "",
    experience: "",
    description: "",
    applicationLink: "",
  });

  const [loading, setLoading] = useState(false);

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
      await API.post("/opportunities", formData);

      toast.success("Opportunity Added Successfully!");

      navigate("/admin/manage");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Add Opportunity");
    }

    setLoading(false);
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-8">
          Add Opportunity
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl">

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6"
          >

            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={formData.title}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              name="domain"
              placeholder="Domain"
              value={formData.domain}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              name="experience"
              placeholder="Experience"
              value={formData.experience}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              name="applicationLink"
              placeholder="Application Link"
              value={formData.applicationLink}
              onChange={handleChange}
              required
              className="border rounded-xl p-4"
            />

            <textarea
              rows="6"
              name="description"
              placeholder="Job Description"
              value={formData.description}
              onChange={handleChange}
              required
              className="border rounded-xl p-4 md:col-span-2"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 md:col-span-2"
            >
              {loading
                ? "Adding..."
                : "Add Opportunity"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddOpportunity;