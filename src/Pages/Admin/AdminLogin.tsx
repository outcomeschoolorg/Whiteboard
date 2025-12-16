import { useState } from "react";
import {  useNavigate } from "react-router-dom";
import axios from "axios";
import logo from '../assets/logo.png'
import BaseUrl from "../../BaseUrl";

const AdminLogin = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e:any) => {
        e.preventDefault();
        setError("");

        
        if (!email || !password) {
            setError("Email and Password are required!");
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post(BaseUrl + "adminLogin", { email, password });

            if (response.data.status) {
                localStorage.setItem("token", response.data.token);
                navigate("/admin-blog");
            } else {
                setError(response.data.message || "Invalid credentials");
                setTimeout(() => {
                    setError("");
                }, 5000);
            }
        } catch (err) {
            setError("Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen background">
            <div className="w-full max-w-md border text-white shadow-md rounded-lg p-6">
                <div className="flex justify-center mb-4">
                        <img src={logo} alt="Logo" className="h-16 logo" />
                </div>
                <h1 className="text-4xl font-bold uppercase text-center my-4">Admin Login</h1>

                {error && <p className="text-red-700 font-semibold my-5 text-center">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                            className="mt-1 block w-full p-2 border text-black rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="password" className="block text-sm font-medium">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            className="mt-1 block w-full p-2 border text-black rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full border py-2 px-4 rounded-md text-xl font-bold hover:bg-white hover:text-blue-900 transition"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button><br />
                     </form>
            </div>
        </div>
    );
};

export default AdminLogin;
