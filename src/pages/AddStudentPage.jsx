import { useState } from "react";
import { UserPlus, BookOpen, GraduationCap, User } from "lucide-react";
import { useNavigate } from "react-router"; // ✅ Correct import
import supabase from "../utils/supabase";

export default function AddStudentPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    yearLevel: "",
    course: "",
    email: "", // optional if your students table includes email
  });

  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const courses = ["BSIT", "BSCS", "BSIS", "BSEMC", "ACT"];
  const yearLevels = [1, 2, 3, 4];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Insert into Supabase
    const { data, error } = await supabase.from("students").insert([
      {
        firstName: formData.firstName,
        lastName: formData.lastName,
        yearLevel: parseInt(formData.yearLevel),
        course: formData.course,
        email: formData.email || null,
      },
    ]);

    if (error) {
      console.error("Error adding student:", error.message);
      alert("Failed to add student. Please try again.");
      return;
    }

    console.log("New Student Added:", data);
    setSubmitted(true);

    // Success message for 1.5 seconds, then return to StudentsPage
    setTimeout(() => {
      navigate("/"); // ✅ route back to StudentsPage
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-500 rounded-full mb-4 shadow-lg shadow-emerald-200/60">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-emerald-900 mb-2">
            Add New Student
          </h1>
          <p className="text-green-700">
            Fill out the form to register a new student
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-green-200 hover:shadow-emerald-200/50 transition-shadow duration-300">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div>
                <label
                  htmlFor="firstName"
                  className="flex items-center text-sm font-semibold text-emerald-900 mb-2"
                >
                  <User className="w-4 h-4 mr-2 text-green-600" />
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 outline-none placeholder-green-400"
                  placeholder="Enter first name"
                />
              </div>

              {/* Last Name */}
              <div>
                <label
                  htmlFor="lastName"
                  className="flex items-center text-sm font-semibold text-emerald-900 mb-2"
                >
                  <User className="w-4 h-4 mr-2 text-green-600" />
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 outline-none placeholder-green-400"
                  placeholder="Enter last name"
                />
              </div>
            </div>

            {/* Course */}
            <div>
              <label
                htmlFor="course"
                className="flex items-center text-sm font-semibold text-emerald-900 mb-2"
              >
                <BookOpen className="w-4 h-4 mr-2 text-green-600" />
                Course
              </label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            {/* Year Level */}
            <div>
              <label
                htmlFor="yearLevel"
                className="flex items-center text-sm font-semibold text-emerald-900 mb-2"
              >
                <GraduationCap className="w-4 h-4 mr-2 text-green-600" />
                Year Level
              </label>
              <select
                id="yearLevel"
                name="yearLevel"
                value={formData.yearLevel}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="">Select year level</option>
                {yearLevels.map((year) => (
                  <option key={year} value={year}>
                    Year {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-700 hover:to-emerald-600 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-green-300/50 flex items-center justify-center space-x-2"
            >
              <UserPlus className="w-5 h-5" />
              <span>Add Student</span>
            </button>
          </form>

          {/* Success Message */}
          {submitted && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
              <p className="text-green-800 text-center font-medium">
                🎉 Student added successfully! Redirecting...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
