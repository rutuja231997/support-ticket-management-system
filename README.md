# Support Ticket Management System

A full-stack web application that allows users to create and manage support tickets while providing administrators with the ability to monitor, filter, and manage tickets.

This project is developed as part of the Full Stack Developer practical assignment for Neurobilts Technology.

## Project Overview

The Support Ticket Management System provides a centralized platform for handling support requests.

The application will have two types of users:

- **Regular User:** Can register, log in, create support tickets, view their tickets, and manage their own open tickets.
- **Administrator:** Can view all support tickets, filter and search tickets, and update ticket statuses.

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS

### Backend

- Node.js
- Express.js
- [Add other backend dependencies]

### Database

- [Database name]
- [ORM / ODM, if applicable]

## Project Structure

```text
ticket-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

## Core Features

### Authentication

- User registration and login.
- User logout.
- Password hashing.
- Seeded administrator account.
- Role-based access control.

### User Dashboard

- Create support tickets.
- View personal tickets.
- View individual ticket details.
- Edit open tickets.
- Delete open tickets.

### Admin Dashboard

- View all support tickets.
- Filter tickets by status and priority.
- Search tickets by title.
- Update ticket status.

### Ticket Management

Each support ticket contains:

| Field       | Description                 |
| ----------- | --------------------------- |
| Title       | Ticket title                |
| Description | Detailed issue description  |
| Priority    | Low, Medium, High           |
| Status      | Open, In Progress, Resolved |
| Creator     | User who created the ticket |
| Created At  | Ticket creation timestamp   |
| Updated At  | Last update timestamp       |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- [Database installation / account]

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ticket-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
DATABASE_URL=your_database_connection_string
CLIENT_URL=http://localhost:5173
```

Configure the database connection and start the backend server.

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file if required:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at:

`http://localhost:5173`

## Environment Variables

Configure the required environment variables before running the application.

Never commit actual credentials, database passwords, or secret keys to the repository.

An `.env.example` file will be provided for reference.

## Security and Authorization

The application is designed to implement the following security measures:

- Server-side input validation.
- Secure password hashing.
- Authentication and authorization.
- Role-based access control.
- Backend permission checks to prevent users from accessing other users' tickets.

## Future Enhancements

- Dashboard statistics based on ticket status.
- Pagination and sorting.
- Automated tests for authentication and ticket permissions.
- Application deployment.

## Assignment Details

**Company:** Neurobilts Technology  
**Assignment:** Full Stack Developer Practical Assignment  
**Project:** Support Ticket Management System

## License

This project is developed for evaluation purposes as part of the recruitment assignment.
