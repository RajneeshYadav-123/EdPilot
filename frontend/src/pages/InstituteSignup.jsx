import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // Importing useNavigate for redirection

const SignupForm = () => {
  const [formData, setFormData] = useState({
    universityName: "",
    email: "",
    password: "",
    coursesOffered: [{ courseName: "", duration: "", description: "" }],
    eligibilityCriteria: [{ courseName: "", criteria: "", minQualification: "" }],
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);  // Loading state

  const navigate = useNavigate(); // Hook for redirection

  const handleInputChange = (e, index, type, field) => {
    if (type === "main") {
      setFormData({ ...formData, [field]: e.target.value });
    } else if (type === "course") {
      const newCourses = [...formData.coursesOffered];
      newCourses[index][field] = e.target.value;
      setFormData({ ...formData, coursesOffered: newCourses });
    } else if (type === "criteria") {
      const newCriteria = [...formData.eligibilityCriteria];
      newCriteria[index][field] = e.target.value;
      setFormData({ ...formData, eligibilityCriteria: newCriteria });
    }
  };

  const addCourse = () => {
    setFormData({
      ...formData,
      coursesOffered: [
        ...formData.coursesOffered,
        { courseName: "", duration: "", description: "" },
      ],
    });
  };

  const addCriteria = () => {
    setFormData({
      ...formData,
      eligibilityCriteria: [
        ...formData.eligibilityCriteria,
        { courseName: "", criteria: "", minQualification: "" },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true); // Start the loader

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
      }

      const data = await response.json();
      setSuccess(data.message);
      setFormData({
        universityName: "",
        email: "",
        password: "",
        coursesOffered: [{ courseName: "", duration: "", description: "" }],
        eligibilityCriteria: [
          { courseName: "", criteria: "", minQualification: "" },
        ],
      });

      localStorage.removeItem("User");
      localStorage.setItem("Institute", data.user._id);

      // Redirect to the home page on success
      navigate("/");  // This assumes the home page is the root route

    } catch (err) {
      setError(err.message || "Registration failed");
      console.error(err);
    } finally {
      setLoading(false); // Stop the loader
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 p-4">
      <div className="w-full max-w-3xl bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 overflow-y-auto max-h-[90vh]">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-8">
          University Signup
        </h1>

        {error && <div className="text-red-400 text-sm mb-4">{error}</div>}
        {success && <div className="text-green-400 text-sm mb-4">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* University Info */}
          <input
            type="text"
            placeholder="University Name"
            value={formData.universityName}
            onChange={(e) => handleInputChange(e, null, "main", "universityName")}
            className="w-full px-4 py-3 bg-gray-700/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="email"
            placeholder="you@university.com"
            value={formData.email}
            onChange={(e) => handleInputChange(e, null, "main", "email")}
            className="w-full px-4 py-3 bg-gray-700/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => handleInputChange(e, null, "main", "password")}
            className="w-full px-4 py-3 bg-gray-700/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Courses Section */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Courses Offered</h2>
            {formData.coursesOffered.map((course, index) => (
              <div
                key={index}
                className="bg-gray-700/50 border border-gray-600 rounded-lg p-4 mb-4"
              >
                <input
                  type="text"
                  placeholder="Course Name"
                  value={course.courseName}
                  onChange={(e) => handleInputChange(e, index, "course", "courseName")}
                  className="w-full mb-3 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Duration"
                  value={course.duration}
                  onChange={(e) => handleInputChange(e, index, "course", "duration")}
                  className="w-full mb-3 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={course.description}
                  onChange={(e) => handleInputChange(e, index, "course", "description")}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addCourse}
              className="w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md hover:from-blue-600 hover:to-indigo-700 transition transform hover:scale-105"
            >
              + Add Course
            </button>
          </div>

          {/* Eligibility Section */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Eligibility Criteria</h2>
            {formData.eligibilityCriteria.map((criteria, index) => (
              <div
                key={index}
                className="bg-gray-700/50 border border-gray-600 rounded-lg p-4 mb-4"
              >
                <input
                  type="text"
                  placeholder="Course Name"
                  value={criteria.courseName}
                  onChange={(e) => handleInputChange(e, index, "criteria", "courseName")}
                  className="w-full mb-3 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Criteria"
                  value={criteria.criteria}
                  onChange={(e) => handleInputChange(e, index, "criteria", "criteria")}
                  className="w-full mb-3 px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Minimum Qualification ID"
                  value={criteria.minQualification}
                  onChange={(e) =>
                    handleInputChange(e, index, "criteria", "minQualification")
                  }
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addCriteria}
              className="w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md hover:from-blue-600 hover:to-indigo-700 transition transform hover:scale-105"
            >
              + Add Criteria
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 mt-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg text-white font-semibold text-lg shadow-md hover:from-green-600 hover:to-blue-700 transition duration-300 transform hover:scale-105"
          >
            {loading ? (
              <span className="animate-spin">Loading...</span> // Loader text
            ) : (
              "Register University"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupForm;
