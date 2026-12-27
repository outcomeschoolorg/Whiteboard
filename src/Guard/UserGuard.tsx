import RoleGuard from "./RoleGuard";
import { setuser } from "../Slices/UserSlices";

const ROLES = ["instructor"];

const UserGuard = () => <RoleGuard roles={ROLES} setUser={setuser} />;

export default UserGuard;
