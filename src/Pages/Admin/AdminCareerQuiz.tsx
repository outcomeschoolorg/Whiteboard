import { useEffect, useState, type ChangeEvent } from "react";
import AdminNav from "./AdminNav";
import axios from "axios";
import BaseUrl from "../../BaseUrl";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

// Career Quiz list item for table
interface CareerQuizItem {
  _id: string;
  fullName: string;
  email: string;
  challenge?: string;
  goal?: string;
}

// Full career quiz details for modal
interface CareerQuizDetails {
  _id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  challenge: string;
  goal: string;
  techComfort: string;
  timeCommitment: string;
  idealJob: string;
  age: string;
  createdAt?: string;
  updatedAt?: string;
}

const AdminCareerQuiz = () => {
  const [data, setData] = useState<CareerQuizItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedQuiz, setSelectedQuiz] = useState<CareerQuizDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState<boolean>(false);

  useEffect(() => {
    fetchCareerQuizzes();
  }, []);

  const fetchCareerQuizzes = async () => {
    try {
      const res = await axios.get<{ status: boolean; data: CareerQuizItem[] }>(
        BaseUrl + 'getAllCareerQuiz'
      );
      if (res.data.status) {
        // console.log(res.data.data);
        setData(res.data.data || []);
      }
    } catch (err: any) {
      console.error("Fetch error:", err);
      toast.error(err.response?.data?.message || "Failed to load career quizzes");
    }
  };

  const deleteCareerQuiz = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this career quiz entry?")) return;

    try {
      await axios.delete(`${BaseUrl}deleteCareerQuiz/${id}`);
      fetchCareerQuizzes();
      toast.success("Career quiz deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const viewCareerQuiz = async (id: string) => {
    setLoadingDetails(true);
    setIsModalOpen(true);

    try {
      const res = await axios.get<{ status: boolean; data: CareerQuizDetails }>(
        `${BaseUrl}getCareerQuizDetails/${id}`
      );
      if (res.data.status) {
        setSelectedQuiz(res.data.data);
      } else {
        throw new Error("Failed to load details");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch career quiz details");
      setIsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedQuiz(null);
  };

  // Helper function to get readable labels for coded values
  const getReadableLabel = (key: string, value: string): string => {
    const labelMaps: Record<string, Record<string, string>> = {
      challenge: {
        'no-growth': 'No growth opportunities',
        'low-earning': 'Not earning enough',
        'repetitive': 'Repetitive job',
        'undervalued': 'Feel undervalued',
        'college-not-for-me': 'College not working'
      },
      goal: {
        'earn-more': 'Earn more money',
        'challenge-grow': 'Challenge and growth',
        'flexibility': 'More flexibility',
        'stable-career': 'Stable career',
        'tech-company': 'Start tech company'
      },
      techComfort: {
        'basic-tools': 'Basic tools',
        'ready-to-learn': 'Ready to learn',
        'familiar-tools': 'Familiar with tools',
        'coding-experience': 'Coding experience'
      },
      timeCommitment: {
        'few-hours': 'Few hours/week',
        '10-15-hours': '10-15 hours/week',
        'flexible': 'Flexible schedule',
        'full-commitment': 'Full commitment'
      },
      idealJob: {
        'improving-products': 'Improving products',
        'helping-people': 'Helping people',
        'analyzing-data': 'Analyzing data',
        'designing-solutions': 'Designing solutions'
      },
      age: {
        'yes': 'Yes (18+)',
        'no': 'No (Under 18)'
      }
    };

    return labelMaps[key]?.[value] || value;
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

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800 uppercase">
          Career Quiz Submissions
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
                {searchTerm ? "No results found" : "No career quiz submissions yet"}
              </p>
            ) : (
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    <th className="p-4 font-bold">Full Name</th>
                    <th className="p-4 font-bold">Email</th>
                    <th className="p-4 font-bold">Current Challenge</th>
                    <th className="p-4 font-bold">Career Goal</th>
                    <th className="p-4 font-bold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((quiz) => (
                    <tr key={quiz._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">{quiz.fullName}</td>
                      <td className="p-4">{quiz.email}</td>
                      <td className="p-4">
                        {getReadableLabel('challenge', quiz.challenge || '')}
                      </td>
                      <td className="p-4">
                        {getReadableLabel('goal', quiz.goal || '')}
                      </td>
                      <td className="p-4 text-center space-x-3">
                        <button
                          onClick={() => viewCareerQuiz(quiz._id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
                          title="View Details"
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
                        <button
                          onClick={() => deleteCareerQuiz(quiz._id)}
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

      {/* Modal for Viewing Full Career Quiz Details */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Career Quiz Submission Details</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {loadingDetails ? (
                <p className="text-center py-10 text-gray-600">Loading details...</p>
              ) : selectedQuiz ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">Personal Information</h3>
                    <DetailRow label="Full Name" value={selectedQuiz.fullName} />
                    <DetailRow label="Email" value={selectedQuiz.email} />
                    <DetailRow label="Phone Number" value={selectedQuiz.phoneNumber} />
                    <DetailRow 
                      label="Age Verification" 
                      value={getReadableLabel('age', selectedQuiz.age)} 
                    />
                    <DetailRow 
                      label="Submitted On" 
                      value={
                        selectedQuiz.createdAt
                          ? new Date(selectedQuiz.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit"
                            })
                          : "N/A"
                      } 
                    />
                  </div>

                  {/* Career Assessment */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">Career Assessment</h3>
                    <DetailRow 
                      label="Current Challenge" 
                      value={getReadableLabel('challenge', selectedQuiz.challenge)} 
                    />
                    <DetailRow 
                      label="Career Goal" 
                      value={getReadableLabel('goal', selectedQuiz.goal)} 
                    />
                    <DetailRow 
                      label="Tech Comfort Level" 
                      value={getReadableLabel('techComfort', selectedQuiz.techComfort)} 
                    />
                    <DetailRow 
                      label="Time Commitment" 
                      value={getReadableLabel('timeCommitment', selectedQuiz.timeCommitment)} 
                    />
                    <DetailRow 
                      label="Ideal Job Focus" 
                      value={getReadableLabel('idealJob', selectedQuiz.idealJob)} 
                    />
                  </div>
                </div>
              ) : (
                <p className="text-center text-red-600 py-10">Failed to load career quiz details.</p>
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
const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="border-b border-gray-200 pb-3">
    <span className="font-semibold text-gray-700">{label}:</span>
    <span className="ml-3 text-gray-900">{value}</span>
  </div>
);

export default AdminCareerQuiz;