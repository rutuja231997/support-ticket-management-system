# TicketFlow -- Support Ticket Management System

A full-stack support ticket management application where users can
create and manage support tickets, while administrators can review,
search, filter, and update tickets.

Developed as part of the Full Stack Developer practical assignment for
**Neurobilts Technology**.

## Features

### Authentication and authorization

- User registration, login, and logout.
- Password hashing with bcrypt.
- JWT authentication using an HTTP-only cookie.
- Role-based access control for regular users and administrators.
- Authentication state restoration after refresh.

### Regular user dashboard

- View dashboard ticket statistics.
- Create and view personal support tickets.
- View individual ticket details.
- Edit and delete own tickets while their status is Open.

### Administrator dashboard

- View all support tickets.
- View ticket statistics.
- Search tickets by title.
- Filter tickets by status and priority.
- Update ticket status.
- View ticket creator information.
- Navigate tickets using pagination.

### Ticket fields

Field Description

---

Title Short summary of the support issue
Description Detailed explanation of the issue
Priority Low, Medium, or High
Status Open, In Progress, or Resolved
Created By User who created the ticket
Created At Ticket creation timestamp
Updated At Last update timestamp

## Technology Stack

### Frontend

- **React.js 19** -- Component-based user interface.
- **Vite** -- Development server and build tool.
- **Tailwind CSS 4** -- Styling.
- **Redux Toolkit** -- Application and authentication state
  management.
- **React Router** -- Client-side routing and protected routes.
- **Axios** -- HTTP requests.
- **Zod** -- Data validation.
- **Lucide React** -- Icons.

### Backend

- **Node.js** -- JavaScript runtime.
- **Express.js** -- REST API framework.
- **MongoDB** -- NoSQL database.
- **Mongoose** -- MongoDB object data modeling.
- **JSON Web Token (JWT)** -- Authentication.
- **bcrypt** -- Password hashing.
- **Zod** -- Server-side request validation.
- **cookie-parser** -- Cookie parsing.
- **CORS** -- Cross-origin request configuration.
- **dotenv** -- Environment variable configuration.

## Project Structure

```text
ticket-management-system/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   └── utils/
│   │       ├── mockUsers.js
│   │       ├── mockTickets.js
│   │       └── seedData.js
│   └── package.json
└── README.md
```

Folder and file names may vary slightly depending on the final
repository structure.

## Prerequisites

- Node.js (LTS version recommended).
- npm.
- MongoDB Atlas account or a local MongoDB deployment configured as a
  replica set.
- Git.

**MongoDB transaction requirement:** The database seeder uses a MongoDB
transaction. Transactions require a replica set or a sharded cluster.
MongoDB Atlas supports transactions. A standalone local MongoDB server
must be configured as a replica set before running the seeder.

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd ticket-management-system
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory. Example:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
PRIVATE_KEY=replace_with_a_long_random_secret
MONGODB_URI=your_mongodb_connection_string
```

Use the exact database environment variable name referenced in
`src/config/db.js`. `MONGODB_URI` above is an example if your
configuration uses a different name.

Start the backend:

```bash
npm run dev
```

The example backend URL is `http://localhost:5000`.

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

This must match the base URL used by the Axios instance.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Environment Variables

Never commit real credentials, database connection strings, or secret
keys to Git.

### Backend

---

Variable Purpose

---

`PORT` Port on which the Express server
listens

`FRONTEND_URL` Allowed frontend origin for CORS

`PRIVATE_KEY` Secret used to sign and verify JWTs

`MONGODB_URI` Example MongoDB connection
variable; use the exact name
expected by `src/config/db.js`

---

### Frontend

Variable Purpose

---

`VITE_BACKEND_URL` Backend API base URL

## Database Seeding

The backend includes mock data for: - 1 administrator account. - 5
regular user accounts. - 20 support tickets, with 4 tickets assigned to
each regular user.

Mock data is maintained separately from the seeding logic:

```text
backend/src/utils/
├── mockUsers.js
├── mockTickets.js
└── seedData.js
```

The seeder: 1. Connects to MongoDB. 2. Starts a MongoDB session and
transaction. 3. Inserts the mock users with bcrypt-hashed passwords. 4.
Associates each ticket with its regular user through `createdBy`. 5.
Inserts the mock tickets. 6. Commits the transaction, or aborts it if an
operation fails.

Run the seeder from the backend directory:

```bash
node src/utils/seedData.js
```

The seeder uses insert-only upsert behavior for existing mock records.
Re-running it does not overwrite existing account passwords or ticket
data.

## Demo Credentials

The following credentials are the expected values in the sample
`mockUsers.js`. Verify that the file contains these values before
sharing the demo.

### Administrator

Field Value

---

Email `admin@ticketflow.com`
Password `Admin@123`
Role Admin

### Regular users

All five regular-user accounts use the demo password `User@123`.

Name Email Password

---

Alex Johnson `alex@example.com` `User@123`
Priya Sharma `priya@example.com` `User@123`
Rahul Patel `rahul@example.com` `User@123`
Sneha Desai `sneha@example.com` `User@123`
Rohan Mehta `rohan@example.com` `User@123`

These are development/demo credentials only. Do not use them for real
accounts or production deployments.

## Application Usage

### Regular user

1.  Log in using a regular-user demo account, or register a new account.
2.  Open the user dashboard to view ticket statistics.
3.  Create a support ticket.
4.  View ticket details and manage personal tickets.
5.  Edit or delete a ticket only while its status is Open.

### Administrator

1.  Log in using the administrator demo account.
2.  Open the admin dashboard.
3.  View all users' support tickets.
4.  Search by ticket title or filter by status and priority.
5.  Change a ticket's status to Open, In Progress, or Resolved.

## Security and Authorization

- Passwords are hashed using bcrypt before storage.
- JWT authentication is implemented using an HTTP-only cookie.
- Authentication middleware verifies the JWT and identifies the
  current user.
- Role-based middleware restricts administrator-only API endpoints.
- Server-side validation checks incoming request data.
- Regular users can access and manage only their own tickets.
- Ticket ownership is checked by the backend, not only by frontend
  route protection.
- Public registration assigns the regular-user role; clients cannot
  register themselves as administrators.

For production, configure HTTPS, secure cookie settings, appropriate
CORS origins, secret management, and CSRF protections as required by the
deployment architecture.

## Known Limitations and Incomplete Features

- The documented setup is primarily for local development and
  assignment demonstration; production deployment configuration may
  need to be added.
- Automated backend and frontend test coverage should be added for
  authentication, role permissions, ticket ownership, filtering, and
  pagination.
- Seeded demo passwords are intentionally simple and must not be used
  in production.
- The database seeder requires MongoDB transaction support. A
  standalone local MongoDB instance needs replica-set configuration.
- Email notifications, file attachments, and real-time ticket updates
  are not included in the described feature set.

## Troubleshooting

### MongoDB connection or transaction errors

- Confirm that the MongoDB connection string is correct.
- Confirm that the database is reachable.
- Ensure the MongoDB deployment supports transactions.
- For local MongoDB, configure a replica set before running the
  seeder.

### Authentication does not persist after refresh

- Confirm that Axios uses `withCredentials: true`.
- Confirm that Express CORS allows the frontend origin and
  credentials.
- Check cookie settings and verify that the profile endpoint returns
  the authenticated user.

### Frontend cannot connect to the backend

- Confirm that the backend server is running.
- Verify `VITE_BACKEND_URL` in the frontend `.env`.
- Verify that the backend CORS origin matches `http://localhost:5173`.

## Assignment Details

- **Company:** Neurobilts Technology
- **Assignment:** Full Stack Developer Practical Assignment
- **Project:** Support Ticket Management System

## License

This project was developed for evaluation purposes as part of the
recruitment assignment.
