import RoleGuard from "./RoleGuard";
import { setStudent } from "../Slices/StudentSlices";

const ROLES = ["student"];

const StudentGuard = () => <RoleGuard roles={ROLES} setUser={setStudent} />;

export default StudentGuard;
