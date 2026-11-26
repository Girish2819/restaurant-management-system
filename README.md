# Restaurant Management System

A full-stack restaurant management application for public menu browsing and day-to-day restaurant operations. It includes role-based admin and waiter dashboards, order management, expenses, staff management, and revenue insights.

## Features

### Public website
- Restaurant landing page
- Public menu with item search and category browsing
- Restaurant story, awards, booking, and contact pages
- Responsive layout
- Progressive Web App (PWA) support

### Admin dashboard
- Today's orders, revenue, expenses, labour cost, profit, and margin
- 7-day and 30-day revenue and expense charts
- Recent order activity
- Add and delete restaurant expenses
- Reset today's orders and expenses
- Create and remove staff members
- Add, edit, search, and delete menu items
- Create dine-in, takeaway, and delivery orders

### Staff dashboard
- Role-based waiter login
- Create orders
- View completed order history
- Track the staff member's order count

### API and authentication
- JWT-based authentication
- Protected routes and role authorization
- bcrypt password hashing
- MongoDB-backed users, menus, orders, and expenses
- Automatic database seeding for the default admin and menu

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
- JSON Web Tokens
- bcryptjs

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

### 2. Configure the backend

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant
JWT_SECRET=replace-with-a-long-random-secret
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

The backend seeds its default admin and menu only when they do not already exist.

## Default Admin Login

Use the following credentials for the first local setup:

```text
Username: ashu123
Password: ashu123
```

Change the default password and `JWT_SECRET` before deploying to production.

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

## Main Routes

| Path | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Welcome page |
| `/menu` | Public | Browse menu items |
| `/our-story` | Public | Restaurant information |
| `/awards` | Public | Awards |
| `/booking` | Public | Table booking |
| `/contact` | Public | Contact information |
| `/auth/login` | Public | Staff and admin login |
| `/admin` | Admin | Operations dashboard |
| `/admin/menu-manager` | Admin | Manage menu items |
| `/admin/take-order` | Admin | Create an order |
| `/waiter` | Waiter | Staff order dashboard |

## API Overview

All protected endpoints require:

```http
Authorization: Bearer <jwt-token>
```

| Area | Endpoints | Access |
| --- | --- | --- |
| Authentication | `POST /api/auth/login`, `GET /api/auth/me` | Public / authenticated |
| Staff | `GET, POST /api/auth/waiters`, `DELETE /api/auth/waiters/:id` | Admin |
| Menu | `GET /api/menu`, `POST, PUT, DELETE /api/menu/:id` | Public reads / admin writes |
| Orders | `GET, POST /api/orders`, `GET /api/orders/recent`, `GET /api/orders/count` | Protected |
| Expenses | `GET, POST /api/expenses` | Admin |
| Dashboard | `GET /api/dashboard/stats`, `GET /api/dashboard/chart`, `POST /api/dashboard/reset-today` | Admin |

## Production Build

Build the frontend:

```bash
cd client
npm run build
```

The static build is generated in `client/dist/`. The included `client/vercel.json` rewrites unmatched routes to `index.html`, allowing React Router paths to work during static hosting.

For deployment:

1. Deploy the backend and set `PORT`, `MONGO_URI`, and `JWT_SECRET` in the hosting environment.
2. Set `VITE_API_URL` to the deployed API URL.
3. Build and deploy the `client` directory.
4. Configure the frontend host to serve `index.html` as a fallback for application routes.

## Data Models

The MongoDB database uses the following main collections:

- `users` - admins and staff members
- `menu` - menu items, categories, codes, and prices
- `orders` - order type, items, amount, status, and waiter
- `expenses` - expense category and amount
- `restaurants` - restaurant profile information
