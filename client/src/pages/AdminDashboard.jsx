import { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaUsers,
  FaBuilding,
  FaLaptopCode,
} from "react-icons/fa";

import Sidebar from "../components/admin/Sidebar";
import API from "../services/api";

function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const jobsRes = await API.get("/opportunities");
      const appRes = await API.get("/applications");

      setJobs(jobsRes.data);
      setApplications(appRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const companies = [...new Set(jobs.map((job) => job.company))].length;
  const domains = [...new Set(jobs.map((job) => job.domain))].length;

  const cards = [
    {
      title: "Total Jobs",
      value: jobs.length,
      icon: <FaBriefcase />,
      color: "bg-blue-600",
    },
    {
      title: "Applications",
      value: applications.length,
      icon: <FaUsers />,
      color: "bg-green-600",
    },
    {
      title: "Companies",
      value: companies,
      icon: <FaBuilding />,
      color: "bg-purple-600",
    },
    {
      title: "Domains",
      value: domains,
      icon: <FaLaptopCode />,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-10">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cards.map((card) => (

            <div
              key={card.title}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
            >

              <div
                className={`${card.color} w-16 h-16 rounded-xl flex items-center justify-center text-white text-3xl mb-5`}
              >
                {card.icon}
              </div>

              <h2 className="text-4xl font-bold">
                {card.value}
              </h2>

              <p className="text-gray-500 mt-2">
                {card.title}
              </p>

            </div>

          ))}

        </div>

        <div className="bg-white rounded-2xl shadow-lg mt-12 p-8">

          <h2 className="text-2xl font-bold mb-6">
            Recent Opportunities
          </h2>

          <table className="w-full">

            <thead>

              <tr className="bg-slate-100">

                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Company</th>
                <th className="p-4 text-left">Location</th>

              </tr>

            </thead>

            <tbody>

              {jobs.slice(0, 5).map((job) => (

                <tr
                  key={job._id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">
                    {job.title}
                  </td>

                  <td className="p-4">
                    {job.company}
                  </td>

                  <td className="p-4">
                    {job.location}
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

export default AdminDashboard;