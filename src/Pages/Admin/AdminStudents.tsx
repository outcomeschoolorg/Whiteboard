import { useEffect, useState } from "react";
import AdminNav from "./AdminNav"
import axios from "axios";
import BaseUrl from "../../BaseUrl";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

interface studentItem {
    _id: string;
    fullName: string;
    email: string;
}

const AdminStudents = () => {

        const [data, setData] = useState<studentItem[]>([]);
        const [searchTerm, setSearchTerm] = useState<string>("");
        const [currentPage, setCurrentPage] = useState<number>(1);

     useEffect(() => {
            fetchStudents();
        }, []);

    const fetchStudents = async () => {
        try {
            const res = await axios.get<{ data: studentItem[] }>(
                `${BaseUrl}getStudents`
            );
            setData(res.data.data || []);
            console.log(res.data.data);
        } catch (err : any) {
            console.error("Fetch error:", err);
            toast.error(err.data.message);
        }
    };

    const deleteStudent = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            await axios.delete(`${BaseUrl}DeleteManagement/${id}`);
            fetchStudents();
            toast.success("User deleted successfully");
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    const viewStudent = async (id: string) =>{

    } 

    const filtered = data.filter(
        (item) =>
            item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
                    Management Students
                </h1>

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
                                        <th className="p-4 font-bold text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginated.map((user) => (
                                        <tr key={user._id} className="border-b hover:bg-gray-50">
                                            <td className="p-4">{user.fullName}</td>
                                            <td className="p-4">{user.email}</td>
                                            <td className="p-4 text-center space-x-3">
                                                <button
                                                    onClick={() => viewStudent(user._id)}
                                                    className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
                                                >
                                                    <i className="fa-solid fa-eye"></i>
                                                </button>
                                                <button
                                                    onClick={() => deleteStudent(user._id)}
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
        </>
    )
}

export default AdminStudents
