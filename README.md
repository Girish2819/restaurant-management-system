# NEW HYDERABADI BIRYANI

A public website for NEW HYDERABADI BIRYANI. Visitors can learn about the restaurant, browse its menu, and request a table booking.

## Features

- Restaurant landing page, story, awards, and contact information
- Public menu with category browsing
- Table booking request form
- Responsive layout and Progressive Web App (PWA) support
- Optional MongoDB-backed public menu API with initial menu seeding

## Tech Stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- Recharts
- Vite PWA plugin

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose

## Project Structure

```text
Restaurant/
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── utils/
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── utils/
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB (local installation or MongoDB Atlas)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Girish2819/restaurant-management-system.git
cd restaurant-management-system
```

### 2. Configure the backend (for the live menu)

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant
```

For MongoDB Atlas, set `MONGO_URI` to your Atlas connection string.

### 3. Install dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### 4. Start the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- API base URL: `http://localhost:5000/api`

The backend seeds the public menu only when the menu collection is empty.

## Frontend Configuration

By default, Axios uses `http://localhost:5000/api`. To use a different API, create `client/.env`:

```env
VITE_API_URL=https://your-api.example.com/api
```

The Vite development server proxies `/api` requests to `http://localhost:5000`.

## Available Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with nodemon |
| `npm start` | Start the API with Node.js |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Public Routes

| Path | Purpose |
| --- | --- |
| `/` | Welcome page |
| `/menu` | Browse menu items |
| `/our-story` | Restaurant information |
| `/awards` | Awards |
| `/booking` | Table booking request form |
| `/contact` | Contact information |

## API Overview

| Endpoint | Purpose |
| --- | --- |
| `GET /api/menu` | Read the restaurant menu |

## Production Build

Build the frontend:

```bash
cd client
npm run build
```

The static build is generated in `client/dist/`. The included `client/vercel.json` rewrites unmatched routes to `index.html`, allowing React Router paths to work during static hosting.

For deployment:

1. Deploy the backend and set `PORT` and `MONGO_URI` in the hosting environment.
2. Set `VITE_API_URL` to the deployed API URL.
3. Build and deploy the `client` directory.
4. Configure the frontend host to serve `index.html` as a fallback for application routes.

## Data Models

The MongoDB database uses the following collection:

- `menu` - menu items, categories, codes, and prices
