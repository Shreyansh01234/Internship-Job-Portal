import { useEffect, useState } from "react";
import API from "../services/api";

import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import FeaturedCompanies from "../components/FeaturedCompanies";
import SearchBar from "../components/SearchBar";
import OpportunityCard from "../components/OpportunityCard";
import LoadingSkeleton from "../components/LoadingSkeleton";

function Home() {
  const [opportunities, setOpportunities] = useState([]);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      const response = await API.get("/opportunities");
      setOpportunities(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOpportunities = opportunities.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase());

    const matchDomain =
      domain === "All" || item.domain === domain;

    return matchSearch && matchDomain;
  });

  const domains = [
    "All",
    ...new Set(opportunities.map((item) => item.domain)),
  ];

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Statistics */}
      <StatsSection />

      {/* Featured Companies */}
      <FeaturedCompanies />

      {/* Main Section */}
      <section className="bg-slate-100 py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="text-center mb-12">

            <h2 className="text-5xl font-bold text-slate-800">
              Latest Opportunities
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Browse internships and jobs from top companies.
            </p>

          </div>

          {/* Search + Filter */}

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">

            <div className="grid md:grid-cols-2 gap-6">

              <SearchBar
                search={search}
                setSearch={setSearch}
              />

              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="
                  border
                  rounded-xl
                  px-5
                  py-4
                  shadow-sm
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              >
                {domains.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* Loading */}

          {loading ? (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {[1, 2, 3, 4, 5, 6].map((item) => (

                <LoadingSkeleton key={item} />

              ))}

            </div>

          ) : filteredOpportunities.length > 0 ? (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {filteredOpportunities.map((opportunity) => (

                <OpportunityCard
                  key={opportunity._id}
                  opportunity={opportunity}
                />

              ))}

            </div>

          ) : (

            <div className="bg-white rounded-3xl shadow-lg p-20 text-center">

              <h2 className="text-3xl font-bold text-slate-700">
                😔 No Opportunities Found
              </h2>

              <p className="text-gray-500 mt-4">
                Try another search keyword or choose a different domain.
              </p>

            </div>

          )}

        </div>

      </section>
    </>
  );
}

export default Home;