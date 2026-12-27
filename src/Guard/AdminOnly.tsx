import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { homeForRole } from "../roles";
import { selectAdmin } from "../selectors";

/** Inside AdminGuard: pages that management users may not open. */
const AdminOnly = () => {
  const { role } = useSelector(selectAdmin);
  return role === "admin" ? <Outlet /> : <Navigate to={homeForRole(role)} replace />;
};

export default AdminOnly;
