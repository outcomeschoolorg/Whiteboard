# Whiteboard

Onboarding portal and admin dashboard for Outcome School. React, TypeScript, Vite, Tailwind and Redux Toolkit.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type check and build
npm run lint
```

The API address is set in `src/BaseUrl.tsx`.

## Roles

| Role | Lands on | Can open |
|---|---|---|
| admin | `/admin/admin-blog` | All `/admin` pages |
| management | `/admin/admin-blog` | `/admin` pages except Management |
| instructor | `/instructor/home` | `/instructor` and `/onboarding` |
| student | `/student/welcome` | `/student` |

`src/Guard/RoleGuard.tsx` applies these rules in the browser only. The API must enforce them too.

## Onboarding

- Instructor steps are listed in `src/Pages/Instructor/Steps/index.ts`.
- Student step order is in `src/onboardingProgress.ts`; the pages are in `src/Pages/Student/StudentSteps`.
- Progress is stored in `localStorage` per user, so it does not follow them to another device.
