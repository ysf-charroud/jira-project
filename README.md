# Digital Library (Jira / Scrum practice project)

Front-end only React app used to practise Jira and Scrum. There is no backend: data is kept in the browser (`localStorage`) so we have something to demo to the professor.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Stack

- React 19 + Vite
- React Router (declarative mode)
- `localStorage` as the fake database

## Authentication (first feature)

- Sign up, log in, log out
- Session survives a page refresh
- Private pages redirect to `/login`, then return you to the page you wanted
- Login and sign-up pages redirect to `/` when already signed in

Code map:

| File | Role |
|---|---|
| `src/services/authService.js` | Fake backend: users + session in `localStorage`, salted SHA-256 password hash |
| `src/context/AuthContext.jsx` | `useAuth()` hook shared by all components |
| `src/components/ProtectedRoute.jsx` | Guards private routes |
| `src/pages/Login.jsx`, `Register.jsx` | Forms with validation and error messages |

> The password hashing only avoids storing clear text. It is not real security: replace `authService.js` with API calls if a backend is ever added.

## Branch and commit convention

`feature/<jira-key>-<short-name>` branches, merged into `main` by pull request. Put the Jira key in each commit, for example `LIB-3: add login form`.
