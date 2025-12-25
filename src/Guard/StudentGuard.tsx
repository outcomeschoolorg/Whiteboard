// src/guards/UserGuard.tsx
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import BaseUrl from "../BaseUrl";
import { setStudent } from "../Slices/StudentSlices";

// Define the expected user shape (adjust according to your actual user data)
interface User {
  _id: string;
  name?: string;
  email?: string;
  // add other fields as needed
}

const StudentGuard: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    // Verify token and fetch user
    axios
      .get<{ status: boolean; data: User }>(`${BaseUrl}getUser`, {
        headers: {
          Authorization: `Bearer ${token}`, // if your backend requires token in header
        },
      })
      .then((res) => {
        if (res.data.status && res.data.data) {
          dispatch(setStudent(res.data.data));
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem("token");
          navigate("/", { replace: true });
        }
      })
      .catch((err) => {
        console.error("Auth check failed:", err);
        localStorage.removeItem("token");
        navigate("/", { replace: true });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [dispatch, navigate]);

  // Loading spinner
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  // Only render children if authenticated
  return isAuthenticated ? <Outlet /> : null;
};

export default StudentGuard;