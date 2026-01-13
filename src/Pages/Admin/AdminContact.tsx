import { useEffect, useState, type ChangeEvent } from "react";
import AdminNav from "./AdminNav";
import axios from "axios";
import BaseUrl from "../../BaseUrl";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

// Contact message list item for table
interface ContactItem {
  _id: string;
  fullName: string;
  email: string;
  message?: string;
  createdAt?: string;
}

// Full contact message details for modal
interface ContactDetails {
  _id: string;
  fullName: string;
  email: string;
  message: string;
  createdAt?: string;
  updatedAt?: string;
}

const AdminContact = () => {
  const [data, setData] = useState<ContactItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedContact, setSelectedContact] = useState<ContactDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState<boolean>(false);

  useEffect(() => {
    fetchContactMessages();
  }, []);

  const fetchContactMessages = async () => {
    try {
      const res = await axios.get<{ status: boolean; data: ContactItem[] }>(
        BaseUrl + 'getAllContact'
      );
      if (res.data.status) {
        setData(res.data.data || []);
      }
    } catch (err: any) {
      console.error("Fetch error:", err);
      toast.error(err.response?.data?.message || "Failed to load contact messages");
    }
  };

  const deleteContact = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this contact message?")) return;

    try {
      await axios.delete(`${BaseUrl}deleteContact/${id}`);
      fetchContactMessages();
      toast.success("Contact message deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const viewContact = async (id: string) => {
    setLoadingDetails(true);
    setIsModalOpen(true);

    try {
      const res = await axios.get<{ status: boolean; data: ContactDetails }>(
        `${BaseUrl}getContactDetails/${id}`
      );
      if (res.data.status) {
        setSelectedContact(res.data.data);
      } else {
        throw new Error("Failed to load details");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch contact details");
      setIsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContact(null);
  };

  // Helper function to format date
  const formatDate = (dateString?: string): string => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // Helper function to truncate long messages
  const truncateMessage = (message?: string, maxLength: number = 50): string => {
    if (!message) return "";
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + "...";
  };

  const filtered = data.filter(
    (item) =>
      item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.message && item.message.toLowerCase().includes(searchTerm.toLowerCase()))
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
          Contact Messages
        </h1>

        <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
          <input
            type="text"
            placeholder="Search by name, email, or message..."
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
                {searchTerm ? "No results found" : "No contact messages yet"}
              </p>
            ) : (
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    <th className="p-4 font-bold">Full Name</th>
                    <th className="p-4 font-bold">Email</th>
                    <th className="p-4 font-bold">Message</th>
                    <th className="p-4 font-bold">Date</th>
                    <th className="p-4 font-bold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((contact) => (
                    <tr key={contact._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">{contact.fullName}</td>
                      <td className="p-4">{contact.email}</td>
                      <td className="p-4">
                        {truncateMessage(contact.message, 60)}
                      </td>
                      <td className="p-4">
                        {formatDate(contact.createdAt)}
                      </td>
                      <td className="p-4 text-center space-x-3">
                        <button
                          onClick={() => viewContact(contact._id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
                          title="View Details"
                        >
                          <i className="fa-solid fa-eye"></i> 
                        </button>
                        <button
                          onClick={() => deleteContact(contact._id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition inline-flex items-center gap-2"
                          title="Delete"
                        >
                          <i className="fa-solid fa-trash"></i> 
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

      {/* Modal for Viewing Full Contact Details */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Contact Message Details</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {loadingDetails ? (
                <p className="text-center py-10 text-gray-600">Loading details...</p>
              ) : selectedContact ? (
                <div className="space-y-6 text-lg">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">Contact Information</h3>
                    <DetailRow label="Full Name" value={selectedContact.fullName} />
                    <DetailRow label="Email" value={selectedContact.email} />
                    <DetailRow label="Date" value={formatDate(selectedContact.createdAt)} />
                  </div>

                  {/* Message */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">Message</h3>
                    <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 whitespace-pre-wrap">
                      {selectedContact.message}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-center text-red-600 py-10">Failed to load contact details.</p>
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

export default AdminContact;