import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000/api/qual"; // adjust if needed

function ProfilePage() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);

  const [qualifications, setQualifications] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({
    standard: "",
    subjects: [{ subjectName: "", obtainedMarks: 0, totalMarks: 100 }],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem("User");
    if (!storedUserId) {
      navigate("/login");
      return;
    }
    setUserId(storedUserId);
  }, [navigate]);

  const fetchQualifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${import.meta.env.VITE_API_URL}profile/view/${userId}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      setQualifications(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchQualifications();
  }, [userId]);

  const certificateScore = useMemo(() => {
    if (!qualifications.length) return 0;
    const totalObtained = qualifications.reduce(
      (acc, q) => acc + q.subjects.reduce((s, subj) => s + subj.obtainedMarks, 0),
      0
    );
    const totalMax = qualifications.reduce(
      (acc, q) => acc + q.subjects.reduce((s, subj) => s + subj.totalMarks, 0),
      0
    );
    return totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;
  }, [qualifications]);

  // ✅ Helpers for form
  const updateFormData = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const updateSubject = (index, field, value) => {
    const newSubjects = [...formData.subjects];
    newSubjects[index][field] = value;
    setFormData((prev) => ({ ...prev, subjects: newSubjects }));
  };

  const addSubject = () =>
    setFormData((prev) => ({
      ...prev,
      subjects: [
        ...prev.subjects,
        { subjectName: "", obtainedMarks: 0, totalMarks: 100 },
      ],
    }));

  const removeSubject = (index) => {
    const newSubjects = formData.subjects.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, subjects: newSubjects }));
  };

  const resetForm = () => {
    setFormData({
      standard: "",
      subjects: [{ subjectName: "", obtainedMarks: 0, totalMarks: 100 }],
    });
    setIsEditing(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.standard ||
      formData.subjects.length === 0 ||
      formData.subjects.some((s) => !s.subjectName)
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);
      let response;
      if (isEditing?.mode === "edit") {
        response = await fetch(`${import.meta.env.VITE_API_URL}profile/update/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            qualId: isEditing.data._id,
            standard: formData.standard,
            subjects: formData.subjects,
          }),
        });
      } else {
        response = await fetch(`${import.meta.env.VITE_API_URL}profile/edit/${userId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            standard: formData.standard,
            subjects: formData.subjects,
          }),
        });
      }

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      await fetchQualifications();
      resetForm();
    } catch (err) {
      setError(err.message);
      alert("Failed to save qualification: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const computeQualScore = (subjects) => {
    if (!subjects.length) return 0;
    const totalObt = subjects.reduce((sum, s) => sum + s.obtainedMarks, 0);
    const totalTot = subjects.reduce((sum, s) => sum + s.totalMarks, 0);
    return totalTot > 0 ? Math.round((totalObt / totalTot) * 100) : 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8 font-sans flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8 font-sans">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-10">
        <h1 className="text-3xl font-bold mb-6 text-center">User Profile</h1>

        {/* Certificate Score */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Qualification Certificate Score:</h2>
          <div className="text-lg font-mono bg-blue-100 dark:bg-blue-900 rounded-md p-4 inline-block">
            {certificateScore} / 100
          </div>
        </section>

        {/* Qualifications Section */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Qualifications:</h2>
            <button
              onClick={() => !isEditing && setIsEditing({ mode: "add", data: null })}
              disabled={isEditing || loading}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              Add Qualification
            </button>
          </div>

          {error && (
            <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 p-4 rounded-md mb-4">
              {error}
            </div>
          )}

          {/* List View */}
          {!isEditing && (
            <div className="space-y-4">
              {qualifications.length === 0 ? (
                <p className="text-gray-500">No qualifications added yet.</p>
              ) : (
                qualifications.map((qual) => {
                  const qualScore = computeQualScore(qual.subjects);
                  return (
                    <div
                      key={qual._id}
                      className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 shadow-sm"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-semibold text-lg">{qual.standard}</div>
                        <div className="font-mono text-lg">{qualScore} / 100</div>
                      </div>
                      <div className="ml-4 space-y-2">
                        {qual.subjects.map((subject, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>{subject.subjectName}:</span>
                            <span>
                              {subject.obtainedMarks} / {subject.totalMarks}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => {
                            setIsEditing({ mode: "edit", data: qual });
                            setFormData({
                              standard: qual.standard,
                              subjects: qual.subjects.map((s) => ({
                                subjectName: s.subjectName,
                                obtainedMarks: s.obtainedMarks,
                                totalMarks: s.totalMarks,
                              })),
                            });
                          }}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                          disabled={loading}
                        >
                          Edit
                        </button>
                        {/* ❌ Delete removed */}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Form View */}
          {isEditing && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Standard:</label>
                <input
                  type="text"
                  value={formData.standard}
                  onChange={(e) => updateFormData("standard", e.target.value)}
                  className="w-full p-2 border rounded-md dark:bg-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Subjects:</label>
                {formData.subjects.map((subject, index) => (
                  <div
                    key={index}
                    className="flex gap-2 mb-2 p-2 bg-white dark:bg-gray-700 rounded-md"
                  >
                    <input
                      type="text"
                      placeholder="Subject Name"
                      value={subject.subjectName}
                      onChange={(e) => updateSubject(index, "subjectName", e.target.value)}
                      className="flex-1 p-2 border rounded-md text-black"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Obtained Marks"
                      value={subject.obtainedMarks}
                      onChange={(e) =>
                        updateSubject(index, "obtainedMarks", parseFloat(e.target.value) || 0)
                      }
                      min="0"
                      className="w-24 p-2 border rounded-md text-black"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Total Marks"
                      value={subject.totalMarks}
                      onChange={(e) =>
                        updateSubject(index, "totalMarks", parseFloat(e.target.value) || 100)
                      }
                      min="1"
                      className="w-24 p-2 border rounded-md text-black'
                      "
                      required
                    />
                    <button
                      type="button"
                      onClick={() => removeSubject(index)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"
                      disabled={formData.subjects.length === 1}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addSubject}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md"
                >
                  Add Subject
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md disabled:opacity-50"
                >
                  {isEditing.mode === "edit" ? "Update" : "Add"} Qualification
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
