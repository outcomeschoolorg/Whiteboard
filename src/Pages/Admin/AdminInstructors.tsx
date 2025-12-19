import { useEffect, useState, type ChangeEvent } from "react";
import AdminNav from "./AdminNav";
import axios from "axios";
import BaseUrl from "../../BaseUrl";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

// Basic list item for table
interface StudentItem {
  _id: string;
  fullName: string;
  email: string;
}

// Full student details for modal
interface StudentDetails {
  _id: string;
  fullName: string;
  email: string;
  username?: string;
  role?: string;
  education?: string;
  job?: string;
  hobbies?: string;
  currentGoal?: string;
  futureGoals?: string;
  position?: string;
  createdAt?: string;
}

const AdminInstructors = () => {
  const [data, setData] = useState<StudentItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState<boolean>(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get<{ data: StudentItem[] }>(`${BaseUrl}getInstructor`);
      setData(res.data.data || []);
    } catch (err: any) {
      console.error("Fetch error:", err);
      toast.error(err.response?.data?.message || "Failed to load students");
    }
  };

  const deleteStudent = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`${BaseUrl}deleteInstructor/${id}`);
      fetchStudents();
      toast.success("Student deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const viewStudent = async (id: string) => {
    setLoadingDetails(true);
    setIsModalOpen(true);

    try {
      // Adjust endpoint if needed — assuming you have a get single student route
      const res = await axios.get<{ data: StudentDetails }>(`${BaseUrl}getInstructorDetails/${id}`);
      setSelectedStudent(res.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch student details");
      setIsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  const filtered = data.filter(
    (item) =>
      item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const goToPage = (page: number) => setCurrentPage(page);

  return (
    <>
      <AdminNav />

      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800 uppercase">
          Instructors Management
        </h1>

        <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full p-4 border-2 border-gray-300 rounded-xl mb-8 focus:outline-none focus:border-blue-500 transition"
          />

          <div className="overflow-x-auto">
            {paginated.length === 0 ? (
              <p className="text-center text-gray-500 py-20 text-lg">
                {searchTerm ? "No results found" : "No instructor yet"}
              </p>
            ) : (
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    <th className="p-4 font-bold">Full Name</th>
                    <th className="p-4 font-bold">Email</th>
                    <th className="p-4 font-bold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((student) => (
                    <tr key={student._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">{student.fullName}</td>
                      <td className="p-4">{student.email}</td>
                      <td className="p-4 text-center space-x-3">
                        <button
                          onClick={() => viewStudent(student._id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
                          title="View Details"
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
                        <button
                          onClick={() => deleteStudent(student._id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition inline-flex items-center gap-2"
                          title="Delete"
                        >
                          <i className="fa-solid fa-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-3 mt-10">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`w-12 h-12 rounded-lg font-bold transition ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal for Viewing Full Details */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Student Details</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {loadingDetails ? (
                <p className="text-center py-10 text-gray-600">Loading details...</p>
              ) : selectedStudent ? (
                <div className="space-y-4 text-lg">
                  <DetailRow label="Full Name" value={selectedStudent.fullName} />
                  <DetailRow label="Email" value={selectedStudent.email} />
                  <DetailRow label="Role" value={selectedStudent.role || "Student"} />
                  <DetailRow label="Position" value={selectedStudent.position || "N/A"} />
                  <DetailRow label="Education" value={selectedStudent.education || "N/A"} />
                  <DetailRow label="Job" value={selectedStudent.job || "N/A"} />
                  <DetailRow label="Hobbies" value={selectedStudent.hobbies || "N/A"} />
                  <DetailRow label="Current Goal" value={selectedStudent.currentGoal || "N/A"} />
                  <DetailRow label="Future Goals" value={selectedStudent.futureGoals || "N/A"} />
                  <DetailRow
                    label="Joined On"
                    value={
                      selectedStudent.createdAt
                        ? new Date(selectedStudent.createdAt).toLocaleDateString()
                        : "N/A"
                    }
                  />
                </div>
              ) : (
                <p className="text-center text-red-600 py-10">Failed to load student details.</p>
              )}

              <div className="mt-8 text-center">
                <button
                  onClick={closeModal}
                  className="bg-gray-600 text-white px-8 py-3 rounded-xl hover:bg-gray-700 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Reusable component for clean detail rows
const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="border-b border-gray-200 pb-3">
    <span className="font-semibold text-gray-700">{label}:</span>
    <span className="ml-3 text-gray-900">{value}</span>
  </div>
);

export default AdminInstructors
