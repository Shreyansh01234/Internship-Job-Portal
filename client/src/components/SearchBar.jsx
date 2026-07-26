import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full max-w-4xl mx-auto">

      <FaSearch
        className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="Search by Job Title or Company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
        w-full
        pl-14
        pr-5
        py-4
        rounded-xl
        border
        bg-white
        shadow-md
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        "
      />

    </div>
  );
}

export default SearchBar;