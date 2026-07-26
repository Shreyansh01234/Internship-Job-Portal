import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Sidebar from "../components/admin/Sidebar";
import API from "../services/api";

function EditOpportunity() {
  const { id } = useParams();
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

  useEffect(() => {
    fetchOpportunity();
  }, []);

  const fetchOpportunity = async () => {
    try {
      const res = await API.get(`/opportunities/${id}`);
      setFormData(res.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load opportunity");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/opportunities/${id}`, formData);

      toast.success("Opportunity Updated Successfully");

      navigate("/admin/manage");
    } catch (error) {
      console.log(error);
      toast.error("Update Failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Edit Opportunity
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl">
          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6"
          >
            <input
              className="border p-4 rounded-xl"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              required
            />

            <input
              className="border p-4 rounded-xl"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company"
              required
            />

            <input
              className="border p-4 rounded-xl"
              name="domain"
              value={formData.domain}
              onChange={handleChange}
              placeholder="Domain"
              required
            />

            <input
              className="border p-4 rounded-xl"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location"
              required
            />

            <input
              className="border p-4 rounded-xl"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Experience"
              required
            />

            <input
              className="border p-4 rounded-xl"
              name="applicationLink"
              value={formData.applicationLink}
              onChange={handleChange}
              placeholder="Application Link"
              required
            />

            <textarea
              className="border p-4 rounded-xl md:col-span-2"
              rows="6"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 md:col-span-2"
            >
              Update Opportunity
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditOpportunity;