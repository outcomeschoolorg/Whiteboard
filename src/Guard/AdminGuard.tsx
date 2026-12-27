import RoleGuard from "./RoleGuard";
import { setAdmin } from "../Slices/AdminSlices";

const ROLES = ["admin", "management"];

const AdminGuard = () => <RoleGuard roles={ROLES} setUser={setAdmin} />;

export default AdminGuard;
