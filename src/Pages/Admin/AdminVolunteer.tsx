import { useEffect, useState, type ChangeEvent } from "react";
import AdminNav from "./AdminNav";
import axios from "axios";
import BaseUrl from "../../BaseUrl";
import { matches, safeLink } from "../../safeContent";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

// Basic list item for table
interface VolunteerItem {
  _id: string;
  fullName: string;
  email: string;
  volunteeringType?: string;
}

// Full volunteer details for modal
interface VolunteerDetails {
  _id: string;
  fullName: string;
  preferredName: string;
  pronouns: string;
  email: string;
  volunteeringType: string;
  recommendedProgram: string;
  languages: string[];
  expertise: string[];
  portfolio?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

const AdminVolunteer = () => {
  const [data, setData] = useState<VolunteerItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<VolunteerDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState<boolean>(false);

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const res = await axios.get<{ status: boolean; data: VolunteerItem[] }>(
        BaseUrl + 'getAllVolunteers'
      );
      if (res.data.status) {
        setData(res.data.data || []);
      }
    } catch (err: any) {
      console.error("Fetch error:", err);
      toast.error(err.response?.data?.message || "Failed to load volunteers");
    }
  };

  const deleteVolunteer = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this volunteer application?")) return;

    try {
      await axios.delete(`${BaseUrl}deleteVolunteer/${id}`);
      fetchVolunteers();
      toast.success("Volunteer deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const viewVolunteer = async (id: string) => {
    setLoadingDetails(true);
    setIsModalOpen(true);

    try {
      const res = await axios.get<{ status: boolean; data: VolunteerDetails }>(
        `${BaseUrl}getVolunteerDetails/${id}`
      );
      if (res.data.status) {
        setSelectedVolunteer(res.data.data);
      } else {
        throw new Error("Failed to load details");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch volunteer details");
      setIsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVolunteer(null);
  };

  const filtered = data.filter(
    (item) =>
      matches(item.fullName, searchTerm) ||
      matches(item.email, searchTerm)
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
          Volunteer Applications Management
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
                {searchTerm ? "No results found" : "No volunteer applications yet"}
              </p>
            ) : (
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    <th className="p-4 font-bold">Full Name</th>
                    <th className="p-4 font-bold">Email</th>
                    <th className="p-4 font-bold">Type</th>
                    <th className="p-4 font-bold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((vol) => (
                    <tr key={vol._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">{vol.fullName}</td>
                      <td className="p-4">{vol.email}</td>
                      <td className="p-4 capitalize">{vol.volunteeringType || "N/A"}</td>
                      <td className="p-4 text-center space-x-3">
                        <button
                          onClick={() => viewVolunteer(vol._id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
                          title="View Details"
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
                        <button
                          onClick={() => deleteVolunteer(vol._id)}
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

      {/* Modal for Viewing Full Volunteer Details */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Volunteer Application Details</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {loadingDetails ? (
                <p className="text-center py-10 text-gray-600">Loading details...</p>
              ) : selectedVolunteer ? (
                <div className="space-y-4 text-lg">
                  <DetailRow label="Full Name" value={selectedVolunteer.fullName} />
                  <DetailRow label="Preferred Name" value={selectedVolunteer.preferredName} />
                  <DetailRow label="Pronouns" value={selectedVolunteer.pronouns} />
                  <DetailRow label="Email" value={selectedVolunteer.email} />
                  <DetailRow label="Volunteering Type" value={selectedVolunteer.volunteeringType} />
                  <DetailRow
                    label="Recommended Program"
                    value={selectedVolunteer.recommendedProgram}
                  />
                  <DetailRow
                    label="Languages"
                    value={selectedVolunteer.languages?.join(", ") || "None"}
                  />
                  <DetailRow
                    label="Areas of Expertise"
                    value={selectedVolunteer.expertise?.join(", ") || "None"}
                  />
                  <DetailRow
                    label="Portfolio / LinkedIn"
                    value={
                      safeLink(selectedVolunteer.portfolio) ? (
                        <a
                          href={safeLink(selectedVolunteer.portfolio)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View Link
                        </a>
                      ) : (
                        selectedVolunteer.portfolio || "Not provided"
                      )
                    }
                  />
                  <DetailRow
                    label="Applied On"
                    value={
                      selectedVolunteer.createdAt
                        ? new Date(selectedVolunteer.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "N/A"
                    }
                  />
                </div>
              ) : (
                <p className="text-center text-red-600 py-10">Failed to load volunteer details.</p>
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

export default AdminVolunteer;