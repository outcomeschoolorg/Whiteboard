import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import AdminNav from "./AdminNav";
import BaseUrl from "../../BaseUrl";
import axios from "axios";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;
const ROLE_CONSTANT = "management";

interface ManagementItem {
    _id: string;
    fullName: string;
    email: string;
    role: string;
    position: string;
}

interface FormDataState {
    fullName: string;
    email: string;
    password: string;
    position: string;
}

const AdminManagement = () => {
    const [formData, setFormData] = useState<FormDataState>({
        fullName: "",
        email: "",
        password: "",
        position: "",
    });

    const [loading, setLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");
    const [data, setData] = useState<ManagementItem[]>([]);
    const [editID, setEditID] = useState<string>("");
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        fetchManagement();
    }, []);

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => setMessage(""), 2000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    const resetForm = () => {
        setFormData({
            fullName: "",
            email: "",
            password: "",
            position: "",
        });
        setEditID("");
        setMessage("");
        setCurrentPage(1);
        fetchManagement();
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        // Required fields (password only required when creating)
        const requiredFields = editID
            ? ["fullName", "email", "position"]
            : ["fullName", "email", "position", "password"];

        const missing = requiredFields.find(
            (field) => !formData[field as keyof FormDataState]?.trim()
        );

        if (missing) {
            const label =
                missing === "fullName"
                    ? "full name"
                    : missing === "email"
                        ? "email"
                        : missing === "position"
                            ? "position"
                            : "password";
            setMessage(`Please enter ${label}`);
            setLoading(false);
            return;
        }

        try {
            // Prepare data with fixed role
            const payload = {
                fullName: formData.fullName.trim(),
                email: formData.email.trim(),
                ...(formData.password.trim() && { password: formData.password.trim() }), 
                role: ROLE_CONSTANT,
                position: formData.position.trim(),
            };

            const url = editID
                ? `${BaseUrl}editManagement/${editID}`
                : `${BaseUrl}userRegister`;

            const res = editID
                ? await axios.patch(url, payload)
                : await axios.post(url, payload);

            if (res.data.status) {
                resetForm();
                toast.success(
                    editID ? "User updated successfully!" : "User created successfully!"
                );
            } else {
                toast.error(res.data.message || "Operation failed");
            }
        } catch (err: any) {
            toast.error(
                err.response?.data?.message || "Operation failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const fetchManagement = async () => {
        try {
            const res = await axios.get<{ data: ManagementItem[] }>(
                `${BaseUrl}getManagement`
            );
            setData(res.data.data || []);
            console.log(res.data.data);
        } catch (err : any) {
            console.error("Fetch error:", err);
            toast.error(err.data.message);
        }
    };

    const deleteManagement = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            await axios.delete(`${BaseUrl}DeleteManagement/${id}`);
            fetchManagement();
            toast.success("User deleted successfully");
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    const editManagement = (item: ManagementItem) => {
        setFormData({
            fullName: item.fullName,
            email: item.email,
            position: item.position,
            password: "", // Never pre-fill password
        });
        setEditID(item._id);
    };

    const filtered = data.filter(
        (item) =>
            item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.position.toLowerCase().includes(searchTerm.toLowerCase())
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

            <div className="container mx-auto px-6 py-12 max-w-7xl">
                <h1 className="text-5xl font-bold text-center mb-12 text-gray-800 uppercase">
                    Management Users
                </h1>

                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Form */}
                    <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            {editID ? "Edit User" : "Add New User"}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <InputField
                                label="Full Name"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                                disabled={loading}
                            />

                            <InputField
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                required
                                disabled={loading}
                            />

                            <InputField
                                label="Position"
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                placeholder="e.g., UI/UX Developer"
                                required
                                disabled={loading}
                            />

                            <InputField
                                label={editID ? "New Password (optional)" : "Password"}
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder={editID ? "Leave blank to keep current" : "Enter password"}
                                required={!editID}
                                disabled={loading}
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 disabled:opacity-60 transition"
                            >
                                {loading ? "Saving..." : editID ? "Update User" : "Create User"}
                            </button>

                            {editID && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="w-full bg-gray-600 text-white font-bold py-4 rounded-xl hover:bg-gray-700 transition"
                                >
                                    Cancel
                                </button>
                            )}
                        </form>
                    </div>

                    {/* Users List */}
                    <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
                        <input
                            type="text"
                            placeholder="Search by name, email, or position..."
                            value={searchTerm}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full p-4 border-2 rounded-xl mb-8 focus:outline-none focus:border-blue-500"
                        />

                        <div className="overflow-x-auto">
                            {paginated.length === 0 ? (
                                <p className="text-center text-gray-500 py-20 text-lg">
                                    {searchTerm ? "No results found" : "No users yet"}
                                </p>
                            ) : (
                                <table className="w-full table-auto border-collapse">
                                    <thead>
                                        <tr className="bg-gray-200 text-left">
                                            <th className="p-4 font-bold">Full Name</th>
                                            <th className="p-4 font-bold">Email</th>
                                            <th className="p-4 font-bold">Position</th>
                                            <th className="p-4 font-bold text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginated.map((user) => (
                                            <tr key={user._id} className="border-b hover:bg-gray-50">
                                                <td className="p-4">{user.fullName}</td>
                                                <td className="p-4">{user.email}</td>
                                                <td className="p-4">{user.position}</td>
                                                <td className="p-4 text-center space-x-3">
                                                    <button
                                                        onClick={() => editManagement(user)}
                                                        className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
                                                    >
                                                       <i className="fa-solid fa-pen-to-square"></i>
                                                    </button>
                                                    <button
                                                        onClick={() => deleteManagement(user._id)}
                                                        className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition"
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
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                    (page) => (
                                        <button
                                            key={page}
                                            onClick={() => goToPage(page)}
                                            className={`w-12 h-12 rounded-lg font-bold transition ${currentPage === page
                                                    ? "bg-blue-600 text-white"
                                                    : "bg-gray-200 hover:bg-gray-300"
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

// Reusable Input Component
const InputField = ({
    label,
    type = "text",
    ...props
}: {
    label: string;
    type?: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
        </label>
        <input
            type={type}
            className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none transition"
            {...props}
        />
    </div>
);

export default AdminManagement;