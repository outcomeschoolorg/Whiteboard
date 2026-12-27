import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { canOpenStep, getProgress, markVisited, resumeStep, STUDENT_STEPS } from "../onboardingProgress";
import { selectStudent } from "../selectors";

/** Keeps students in order through the onboarding steps and remembers how far they got. */
const StudentStepGuard = () => {
  const { pathname } = useLocation();
  const userId = useSelector(selectStudent)._id;
  const step = STUDENT_STEPS.indexOf(pathname.split("/").filter(Boolean).pop() ?? "") + 1;
  const progress = getProgress("student", userId);
  const allowed = canOpenStep(progress, step);

  useEffect(() => {
    if (allowed) markVisited("student", userId, step);
  }, [allowed, userId, step]);

  if (!allowed) {
    const next = progress.videoDone
      ? STUDENT_STEPS[resumeStep(progress, STUDENT_STEPS.length) - 1]
      : "video";
    return <Navigate to={`/student/${next}`} replace />;
  }

  return <Outlet />;
};

export default StudentStepGuard;
