import { useState,type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import BaseUrl from "../../BaseUrl";

const AdminRegister: React.FC = () => {
    const navigate = useNavigate();
    
    const [fName, setFName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        // Basic Validatin
        if (!fName || !email || !password) {
            setError("Name, email, and password are required!");
            return;
        }

        try {
            setLoading(true);
            
            const response = await axios.post<{ status: boolean; message?: string }>(
                `${BaseUrl}userRegister`,
                { fName, email, password }
            );

            if (response.data.status) {
                navigate("/");
            } else {
                setError(response.data.message || "Registration failed");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "Register failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md border border-gray-300 bg-gray-900 text-white shadow-xl rounded-lg p-8">
                <h1 className="text-4xl font-bold uppercase text-center mb-6">
                    Admin Register
                </h1>

                {error && (
                    <p className="text-red-400 text-center bg-red-900/20 py-2 rounded mb-4">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="fName" className="block text-sm font-medium mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            id="fName"
                            value={fName}
                            onChange={(e) => setFName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold text-xl rounded-md transition duration-200"
                    >
                        {loading ? "Submitting..." : "Register"}
                    </button>

                    <div className="text-center mt-4">
                        <Link
                            to="/"
                            className="text-blue-400 hover:underline text-sm"
                        >
                            Go Back to Login
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminRegister;