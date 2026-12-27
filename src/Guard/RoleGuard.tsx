import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { UnknownAction } from "@reduxjs/toolkit";
import axios from "axios";
import BaseUrl from "../BaseUrl";
import { homeForRole } from "../roles";
import type { User } from "../selectors";

interface RoleGuardProps {
  roles: string[];
  /** Action creator that stores the fetched user. */
  setUser: (user: User) => UnknownAction;
}

interface State {
  status: "loading" | "loggedOut" | "unreachable" | "ready";
  role?: string;
}

const RoleGuard = ({ roles, setUser }: RoleGuardProps) => {
  const dispatch = useDispatch();
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    const logOut = () => {
      localStorage.removeItem("token");
      setState({ status: "loggedOut" });
    };

    const check = async () => {
      if (!localStorage.getItem("token")) return logOut();
      try {
        // The axios interceptor in App.tsx attaches the token.
        const { data } = await axios.get<{ status: boolean; data?: User }>(`${BaseUrl}getUser`);
        if (cancelled) return;
        if (!data.status || !data.data) return logOut();
        dispatch(setUser(data.data));
        setState({ status: "ready", role: data.data.role });
      } catch (err) {
        if (cancelled) return;
        console.error("Auth check failed:", err);
        // Only a rejected token logs the user out; an outage should not.
        if (axios.isAxiosError(err) && err.response?.status === 401) return logOut();
        setState({ status: "unreachable" });
      }
    };

    check();
    return () => {
      cancelled = true;
    };
  }, [attempt, dispatch, setUser]);

  if (state.status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (state.status === "unreachable") {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-screen bg-gray-50">
        <p className="text-gray-700 text-lg">We couldn't reach the server.</p>
        <button
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((n) => n + 1);
          }}
          className="px-6 py-3 bg-[#5126BF] text-white rounded-md font-semibold"
        >
          Try again
        </button>
      </div>
    );
  }

  if (state.status === "loggedOut") return <Navigate to="/login" replace />;

  if (!state.role || !roles.includes(state.role)) {
    return <Navigate to={homeForRole(state.role)} replace />;
  }

  return <Outlet />;
};

export default RoleGuard;
