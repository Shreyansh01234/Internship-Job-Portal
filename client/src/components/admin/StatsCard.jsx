import React from "react";

function StatsCard({
  title,
  value,
  icon,
  color,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center">

      <div>

        <p className="text-gray-500">
          {title}
        </p>

        <h2 className="text-4xl font-bold mt-2">
          {value}
        </h2>

      </div>

      <div className={color}>
        {icon}
      </div>

    </div>
  );
}

export default StatsCard;