export const SUPPORT_EMAIL = "info@outcomeschool.org";

/** Landing page for each role, used after login and when a guard turns someone away. */
export const homeForRole = (role?: string): string => {
  switch (role) {
    case "admin":
    case "management":
      return "/admin/admin-blog";
    case "instructor":
      return "/instructor/home";
    case "student":
      return "/student/welcome";
    default:
      return "/";
  }
};
