# COMP229 Assignments 2 & 3 – MyPortfolio

This project combines the React/Vite frontend from Assignment 1 with the Express, MongoDB and Mongoose backend for Assignment 2.

## Project layout
- `client/` – your Assignment 1 React frontend
- `server.js` – Express server entry point
- `backend/config/` – MongoDB connection
- `backend/models/` – Contact, Project, Qualification and User models
- `backend/controllers/` – CRUD and authentication controller functions
- `backend/routes/` – REST API routes

## Assignment 3 features
- React Sign Up and Sign In forms with JWT authentication.
- New registrations are always assigned the `user` role.
- An administrator is seeded into MongoDB using private `.env` credentials (`npm run seed:admin`).
- Project, qualification and contact records are read from MongoDB by the public portfolio pages.
- The Admin dashboard can create, update and delete projects, qualifications and contacts.
- API writes for projects and qualifications, and contact updates/deletes, require a valid Admin JWT. The public contact form can submit a message.
- `GET /api/auth/me` returns the currently signed-in account.

## 1. Install
Install Node.js LTS and create a MongoDB Atlas database.

At the project root:
1. Copy `.env.example` to `.env`.
2. Put your own MongoDB Atlas connection string in `MONGODB_URI`. Keep the database name `Portfolio`.
3. Set a private `JWT_SECRET` value. Do not share it or commit `.env`.
4. Run `npm install`.

Create the administrator once with `npm run seed:admin`.

Then install client packages:
1. `cd client`
2. Run `npm install`.

## 2. Run frontend and backend together
From the `client` folder, run:

```bash
npm run dev
```

The client script runs Vite and `nodemon ../server.js` concurrently, as described in the assignment instructions.

- Frontend: `http://localhost:5173/`
- Backend: `http://localhost:5000/`
- Backend root message: `Welcome to my Portfolio API.`

The terminal should display the MongoDB connection message and server port.

## 3. MongoDB collections and fields
Database: `Portfolio`

- `contacts`: `firstname` (String), `lastname` (String), `email` (String)
- `projects`: `title` (String), `firstname` (String), `lastname` (String), `email` (String), `completion` (Date), `description` (String)
- `qualifications`: `title` (String), `firstname` (String), `lastname` (String), `email` (String), `completion` (Date), `description` (String)
- `users`: `name` (String), `email` (String), `hashed_password` (String), `salt` (String), `created` (Date), `updated` (Date)

The User model follows the Week 6 lecture approach: a virtual `password`, `makeSalt()`, `encryptPassword()` using Node's built-in `crypto` module, and `authenticate()`.

## 4. API endpoints
### Contacts – `/api/contacts`
- `GET /api/contacts`
- `GET /api/contacts/:id`
- `POST /api/contacts` (JWT required)
- `PUT /api/contacts/:id` (JWT required)
- `DELETE /api/contacts/:id` (JWT required)
- `DELETE /api/contacts` (JWT required)

### Projects – `/api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects` (JWT required)
- `PUT /api/projects/:id` (JWT required)
- `DELETE /api/projects/:id` (JWT required)
- `DELETE /api/projects` (JWT required)

### Qualifications – `/api/qualifications`
- `GET /api/qualifications`
- `GET /api/qualifications/:id`
- `POST /api/qualifications` (JWT required)
- `PUT /api/qualifications/:id` (JWT required)
- `DELETE /api/qualifications/:id` (JWT required)
- `DELETE /api/qualifications` (JWT required)

### Users – `/api/users`
- `POST /api/users` – register a user
- `GET /api/users` – list users (JWT required)
- `GET /api/users/:userId` – read user (JWT required)
- `PUT /api/users/:userId` – update own user only (JWT + authorization required)
- `DELETE /api/users/:userId` – delete own user only (JWT + authorization required)
- `DELETE /api/users` – delete all users (JWT required; use only for testing)

### Authentication – `/api/auth`
- `POST /api/auth/signin` – sign in and receive a JWT
- `GET /api/auth/signout` – clear the `t` cookie

Protected routes use `requireSignin`. User update/delete routes also use `hasAuthorization`, which compares the authenticated user's `_id` with the requested profile's `_id`, following the Week 6 slides.

## 5. Test with Postman or Thunder Client

### Register
`POST http://localhost:5000/api/users`

Body → raw → JSON:
```json
{
  "name": "Asim Kayani",
  "email": "your-email@example.com",
  "password": "ChangeThisPassword"
}
```
Use at least six characters for the test password. Do not use a real account password.

### Sign in
`POST http://localhost:5000/api/auth/signin`

```json
{
  "email": "your-email@example.com",
  "password": "ChangeThisPassword"
}
```
Copy the returned `token`.

### Test a protected endpoint
For example, `POST http://localhost:5000/api/contacts`.

Add header:
`Authorization: Bearer YOUR_TOKEN`

Body:
```json
{
  "firstname": "Asim",
  "lastname": "Kayani",
  "email": "your-email@example.com"
}
```

Repeat tests for GET by ID, PUT by ID, DELETE by ID and DELETE all for each collection. Use disposable test records when testing delete-all.

## 6. Screenshots required for the Word document
Capture actual screenshots after running the project:
1. MongoDB Atlas showing database `Portfolio` and the four collections.
2. Browser showing `http://localhost:5000/` and the welcome message.
3. Terminal showing successful MongoDB connection and server running.
4. Postman/Thunder Client tests showing successful GET, POST, PUT and DELETE operations for the APIs.
5. Sign-in response showing a JWT returned (hide the token in the final report if desired).
6. Protected request without a token returning 401.
7. User update/delete attempt against another user's ID returning 403.

## 7. Deployment
See `DEPLOYMENT.md` for deploying the Express API to Render and the React frontend to Vercel. Set `VITE_API_URL` in the Vercel project to the deployed API URL.

## 8. Before submission
- Zip the complete project folder (exclude `node_modules`, `.env`, and `.git`).
- Push the project to GitHub and include its URL in your Word document.
- Include the screenshots in the Word document.
- Keep your MongoDB URI and JWT secret private.

The project was run with the student's MongoDB Atlas cluster during development. The Portfolio database and four collections were visible in Atlas. The student reported successful project CRUD tests, contact GET/POST tests, user registration, and JWT sign-in. Some required API tests and screenshots were not completed during the working session; see the accompanying assignment report checklist. Do not treat uncompleted tests as passed.
