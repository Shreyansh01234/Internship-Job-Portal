function FeaturedCompanies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
    "Accenture",
    "IBM",
    "Adobe",
  ];

  return (
    <section className="bg-white py-16">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-800">
          Trusted by Top Companies
        </h2>

        <p className="text-center text-gray-500 mt-3 mb-12">
          Discover opportunities from leading companies across industries.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {companies.map((company) => (

            <div
              key={company}
              className="
                bg-slate-50
                rounded-2xl
                shadow-md
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
                p-8
                flex
                items-center
                justify-center
                text-xl
                font-bold
                text-slate-700
              "
            >
              {company}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedCompanies;