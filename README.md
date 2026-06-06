# Store Rating System (RateMaster)

A complete, production-grade Store Rating Web Application featuring a Node.js + Express backend, MySQL database managed via Prisma ORM, and a responsive React (Vite) + Bootstrap frontend.

---

## Project Structure

```text
store-rating-system/
├── backend/
│   ├── prisma/
│   │   ├── migrations/      # SQL database schema migrations
│   │   └── schema.prisma    # Prisma Client models definition
│   ├── src/
│   │   ├── config/          # Prisma database client instance
│   │   ├── controllers/     # Authentication, stores, ratings, owner, and admin endpoints
│   │   ├── middleware/      # Authentication, role verification, validation, and error handlers
│   │   ├── routes/          # Express route registration mappings
│   │   └── utils/           # JWT generation utility
│   ├── .env                 # Environment config file
│   ├── server.js            # Express app entry script
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── assets/          # Static image / graphics resources
    │   ├── components/      # Navbar, ProtectedRoute guard, LoadingSpinner
    │   ├── context/         # AuthContext and ToastContext providers
    │   ├── pages/           # Pages (Login, Register, Profile, Dashboards, Users/Stores)
    │   ├── utils/           # Axios instance configuration
    │   ├── App.jsx          # Route declarations
    │   ├── index.css        # Main stylesheet (custom dark theme, micro-animations)
    │   └── main.jsx         # React application bootstrapping
    ├── index.html           # Main HTML shell
    ├── vite.config.js       # Vite React compile config
    └── package.json
```

---

## Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MySQL Database Server](https://www.mysql.com/) (running locally or remotely)

### Step 1: Database Setup
1. Create a database in MySQL named `store_rating_db`:
   ```sql
   CREATE DATABASE store_rating_db;
   ```

### Step 2: Backend Configuration
1. Open the `/backend` directory.
2. Edit `.env` to configure your MySQL database connection URL:
   ```env
   PORT=5000
   DATABASE_URL="mysql://username:password@localhost:3306/store_rating_db"
   JWT_SECRET="your-jwt-strong-secret-key"
   ```
3. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Run migrations to initialize tables and structure in your database:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Spin up the backend development server:
   ```bash
   npm run dev
   ```
   The backend server should start running at `http://localhost:5000`.

### Step 3: Frontend Configuration
1. Open the `/frontend` directory.
2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
3. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
   The frontend should spin up, usually available at `http://localhost:5173`.

---

## API Documentation

### 1. Authentication & Profiles
| Route | Method | Access | Description | Payload Example |
| :--- | :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Public | Registers a new USER account. | `{ "name": "Alexander Hamilton Vance", "email": "alex@domain.com", "password": "Password123!", "address": "123 Main St" }` |
| `/api/auth/login` | `POST` | Public | Login credentials check. Returns JWT token. | `{ "email": "alex@domain.com", "password": "Password123!" }` |
| `/api/auth/profile` | `GET` | Authenticated | Decodes & checks JWT validity, returning user context. | Headers: `Authorization: <token>` |
| `/api/auth/change-password` | `PUT` | Authenticated | Changes password after validation. | `{ "currentPassword": "Password123!", "newPassword": "NewPassword123!" }` |

### 2. Store Search, Sorting & Ratings
| Route | Method | Access | Description | Parameters / Payload |
| :--- | :--- | :--- | :--- | :--- |
| `/api/stores` | `GET` | Authenticated | Returns search-filtered, sorted, paginated list of stores. | Queries: `search`, `sortBy`, `sortOrder`, `page`, `limit` |
| `/api/ratings/add-rating` | `POST` | USER | Submits a store rating (1-5 stars). | `{ "storeId": 1, "rating": 5 }` |
| `/api/ratings/update-rating` | `PUT` | USER | Modifies a user's existing rating. | `{ "storeId": 1, "rating": 4 }` |

### 3. Store Owner Dashboard
| Route | Method | Access | Description | Parameters / Payload |
| :--- | :--- | :--- | :--- | :--- |
| `/api/owner/dashboard` | `GET` | STORE_OWNER | Fetches store stats, average rating, reviews, and customer details. | Headers: `Authorization: <token>` |

### 4. Admin Management (ADMIN role only)
| Route | Method | Access | Description | Payload Example |
| :--- | :--- | :--- | :--- | :--- |
| `/api/admin/dashboard-stats` | `GET` | ADMIN | Aggregated system metrics counts. | Headers: `Authorization: <token>` |
| `/api/admin/add-user` | `POST` | ADMIN | Manual user/owner/admin creation. | `{ "name": "Alexander Hamilton Vance", "email": "alex@domain.com", "password": "Password123!", "address": "123 Main St", "role": "STORE_OWNER" }` |
| `/api/admin/add-store` | `POST` | ADMIN | Creates a store and maps it to a STORE_OWNER. | `{ "name": "Caffeine Express", "email": "caffeine@express.com", "address": "456 Tech St", "ownerId": 3 }` |
| `/api/admin/stores` | `GET` | ADMIN | Lists all stores. | Headers: `Authorization: <token>` |
| `/api/admin/users` | `GET` | ADMIN | Paginated, filterable system user index. | Queries: `name`, `email`, `address`, `role`, `page`, `limit` |
| `/api/admin/users/:id` | `GET` | ADMIN | Detailed user profile log containing reviews or stores. | Parameters: `id` |

---

## Validation & Business Rules

1. **User Name**: Must be between 20 and 60 characters long.
2. **Password Strength**: 8-16 characters containing at least one uppercase letter and one special character.
3. **Roles**: Access is managed dynamically in both backend (`roleMiddleware`) and frontend (`ProtectedRoute`):
   - `ADMIN` manages user and store listings.
   - `STORE_OWNER` monitors rating feedback on their dashboard.
   - `USER` submits or edits store feedback.
4. **Ratings**: Users can only submit one rating per store (secured by MySQL unique compound key `(userId, storeId)`). Subsequent rating submissions utilize the `updateRating` API.

---

## License

MIT License. Designed with excellence.
