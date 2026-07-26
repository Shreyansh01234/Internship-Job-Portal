import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>

            <h2 className="text-3xl font-bold">
              CareerConnect
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              A modern Internship & Job Listing Portal built using
              React, Node.js, Express and MongoDB.
            </p>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Home</li>

              <li>Dashboard</li>

              <li>Jobs</li>

              <li>Applications</li>

            </ul>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-5 text-2xl">

              <FaGithub className="cursor-pointer hover:text-blue-400" />

              <FaLinkedin className="cursor-pointer hover:text-blue-400" />

              <FaEnvelope className="cursor-pointer hover:text-blue-400" />

            </div>

          </div>

        </div>

        <hr className="border-slate-700 my-10" />

        <p className="text-center text-gray-400">
          © 2026 CareerConnect | Built with ❤️ using React & Node.js
        </p>

      </div>

    </footer>
  );
}

export default Footer;