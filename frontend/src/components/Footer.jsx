import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold">
            ED<span className="text-pink-500">PILOT</span>
          </h2>
          <p className="mt-3 text-gray-300 text-sm leading-relaxed">
            Guiding Students, Corporates & Professionals with career insights,
            mentorship, and growth opportunities.
          </p>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Features</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Corporates</li>
            <li>Students</li>
            <li>Working Professionals</li>
            <li>Knowledge Gateway</li>
            <li>Pricing</li>
            <li>Contact</li>
            <li>Login</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Assessments</li>
            <li>Upload Documents</li>
            <li>Search College</li>
            <li>Internships</li>
            <li>Jobs</li>
            <li>Higher Studies</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-300 text-sm">Email: support@edpilot.com</p>
          <p className="text-gray-300 text-sm">Phone: +91 98765 43210</p>
          <div className="flex space-x-4 mt-3">
            <a href="#" className="hover:text-pink-400">
              Facebook
            </a>
            <a href="#" className="hover:text-pink-400">
              LinkedIn
            </a>
            <a href="#" className="hover:text-pink-400">
              Twitter
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 px-[150px]">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">EDPILOT</span>. All Rights
          Reserved.
        </p>
        <p className="mt-2 md:mt-0">
          Created with <span className="text-pink-500">❤</span> by
          <span className="font-semibold text-white"> Team Cyphers</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
