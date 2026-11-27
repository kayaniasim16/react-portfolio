# Assignment 3 deployment notes

## Backend (Render)
1. Create a Web Service from the GitHub repository and set the Root Directory to the repository root.
2. Render uses `npm install` and `npm start` from `render.yaml`.
3. Set `MONGODB_URI` to the private MongoDB Atlas connection string for the `Portfolio` database.
4. Set `JWT_SECRET` to a long random secret.
5. Set `CLIENT_ORIGIN` to the deployed Vercel website origin (for example `https://your-site.vercel.app`).
6. Deploy and verify the service root displays `Welcome to my Portfolio API.`

## Seed the administrator
Run this once from the repository root after setting `MONGODB_URI`, `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in a private `.env` file:

```bash
npm run seed:admin
```

The script creates or updates that MongoDB account with the `admin` role. Public signup always creates the `user` role. Do not commit `.env`.

## Frontend (Vercel)
1. Keep the Vercel project Root Directory set to `client`.
2. Add the environment variable `VITE_API_URL` with the deployed Render service URL (no trailing slash).
3. Redeploy the Vercel project so the React build uses the API URL.

## Local development
- Copy root `.env.example` to `.env` and add private MongoDB/JWT/Admin values.
- In one terminal at the root: `npm install`.
- In another terminal: `cd client` then `npm install`.
- Seed the administrator once with `npm run seed:admin` from the root.
- From `client`, run `npm run dev` to start Vite and the Express server concurrently.
- Frontend: `http://localhost:5173`; API: `http://localhost:5000`.
