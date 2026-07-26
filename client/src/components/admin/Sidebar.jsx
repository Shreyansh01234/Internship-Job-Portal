import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaPlusCircle,
  FaBriefcase,
  FaUsers,
} from "react-icons/fa";

function Sidebar() {
  const menu = [
    {
      title: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/admin",
    },
    {
      title: "Add Opportunity",
      icon: <FaPlusCircle />,
      path: "/admin/add",
    },
    {
      title: "Manage Opportunities",
      icon: <FaBriefcase />,
      path: "/admin/manage",
    },
    {
      title: "Applications",
      icon: <FaUsers />,
      path: "/admin/applications",
    },
  ];

  return (
    <div className="w-72 bg-slate-900 text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-10 text-center">
        CareerConnect
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 p-4 rounded-xl transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-700"
              }`
            }
          >
            {item.icon}
            {item.title}
          </NavLink>
        ))}

      </nav>

    </div>
  );
}

export default Sidebar;