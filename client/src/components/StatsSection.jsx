import {
  FaBriefcase,
  FaBuilding,
  FaUsers,
  FaLaptopCode,
} from "react-icons/fa";

function StatsSection() {
  const stats = [
    {
      number: "120+",
      title: "Live Jobs",
      icon: <FaBriefcase />,
      color: "text-blue-600",
    },
    {
      number: "50+",
      title: "Companies",
      icon: <FaBuilding />,
      color: "text-green-600",
    },
    {
      number: "500+",
      title: "Applications",
      icon: <FaUsers />,
      color: "text-purple-600",
    },
    {
      number: "25+",
      title: "Domains",
      icon: <FaLaptopCode />,
      color: "text-orange-500",
    },
  ];

  return (
    <section className="bg-slate-100 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((item) => (

            <div
              key={item.title}
              className="
              bg-white
              rounded-2xl
              shadow-lg
              hover:shadow-2xl
              hover:-translate-y-2
              transition-all
              duration-300
              p-8
              text-center
              "
            >

              <div
                className={`text-5xl mb-5 flex justify-center ${item.color}`}
              >
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold text-slate-800">
                {item.number}
              </h2>

              <p className="text-gray-500 mt-2">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default StatsSection;