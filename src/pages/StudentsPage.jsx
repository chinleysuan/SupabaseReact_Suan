import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import supabase from "../utils/supabase";
import { User, BookOpen, UserPlus } from "lucide-react";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const getStudents = async () => {
    const { data } = await supabase.from("students").select();
    console.log(data);
    setStudents(data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-200 to-green-400 px-6 py-10">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-green-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-extrabold text-emerald-800 flex items-center gap-3">
            <User className="text-green-600 w-8 h-8" />
            Student Directory
          </h1>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/addStudents")}
              className="flex items-center gap-2 bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-emerald-800 transition-colors shadow-md hover:shadow-lg"
            >
              <UserPlus className="w-5 h-5" />
              Add New Student
            </button>

            <button
              onClick={getStudents}
              className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
            >
              Refresh List
            </button>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-x-auto rounded-2xl border border-green-200 shadow-lg">
          <table className="min-w-full divide-y divide-green-200">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                  First Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                  Last Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                  Email
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-green-100 bg-white">
              {students.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-emerald-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-900">
                    {student.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {student.firstName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {student.lastName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.email}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {students.length === 0 && (
            <div className="text-center py-10 text-green-800 font-medium">
              <BookOpen className="mx-auto mb-3 w-10 h-10 text-green-600 animate-bounce" />
              No students found
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
