import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import Sidebar from "../components/admin/Sidebar";
import API from "../services/api";

function ManageOpportunities() {
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      const res = await API.get("/opportunities");
      setOpportunities(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteOpportunity = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/opportunities/${id}`);

      toast.success("Opportunity Deleted Successfully");

      fetchOpportunities();
    } catch (err) {
      console.log(err);
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-8">
          Manage Opportunities
        </h1>

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-200">

              <tr>

                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Company</th>
                <th className="p-4 text-left">Domain</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {opportunities.map((job) => (

                <tr
                  key={job._id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">{job.title}</td>
                  <td className="p-4">{job.company}</td>
                  <td className="p-4">{job.domain}</td>
                  <td className="p-4">{job.location}</td>

                  <td className="p-4">

                    <div className="flex justify-center gap-5">

                      <Link
                        to={`/admin/edit/${job._id}`}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaEdit />
                      </Link>

                      <button
                        onClick={() => deleteOpportunity(job._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ManageOpportunities;