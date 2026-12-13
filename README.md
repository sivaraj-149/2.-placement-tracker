# Placement Tracker

A full-stack MERN application designed to manage and track job applications in one place. It helps users organize their applications, monitor progress, and view application statistics through a dashboard.

## Features

- **Add Applications:** Add company name, job role, and application status.
- **View Applications:** Display all saved job applications.
- **Edit Applications:** Update existing application details.
- **Delete Applications:** Delete applications with a confirmation dialog.
- **Search:** Search applications by company name.
- **Filter:** Filter applications by application status.
- **Dashboard Statistics:** View total applications and counts for Applied, Assessment, Interview, Selected, and Rejected statuses.
- **Form Validation:** Prevent empty or whitespace-only company names and job roles.
- **Input Trimming:** Remove unnecessary leading and trailing spaces.
- **Error Handling:** Display loading and server connection error messages.
- **Database Persistence:** Store application records in MongoDB.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development server |
| CSS | Styling and responsive layout |
| Axios | HTTP requests from frontend |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |

## Project Structure

```text
placement-tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── applicationApi.js
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Application Status Options

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sivaraj-149/2.-placement-tracker.git
cd 2.-placement-tracker
```

### 2. Set Up the Backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 3. Set Up the Frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the URL displayed by Vite, usually:

`http://localhost:5173`

**Note:** Both frontend and backend servers must be running for the application to work.

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create a new application |
| PUT | `/api/applications/:id` | Update an existing application |
| DELETE | `/api/applications/:id` | Delete an application |

## CodeZero Development Experience

CodeZero was used as an AI coding assistant during the development process.

### Activity 1: Rejected Applications Dashboard Statistic

- Asked CodeZero to add a rejected applications statistic to the dashboard.
- Reviewed the generated code changes.
- Independently changed an application's status to Rejected.
- Verified that the rejected applications count updated correctly.

### Activity 2: Delete Confirmation

- Asked CodeZero to add a confirmation dialog before deleting an application.
- Reviewed the generated implementation.
- Tested both Cancel and OK actions.
- Verified that Cancel preserved the application and OK deleted it.

### Activity 3: Form Validation

- Asked CodeZero to implement validation for company name and job role.
- Added checks for empty and whitespace-only values.
- Ensured leading and trailing spaces were removed.
- Independently tested invalid inputs, valid inputs, and both Add and Edit operations.
- Verified that invalid data was not submitted.

## Testing and Verification

The following functionality was manually tested:

- Creating new job applications.
- Editing existing applications.
- Deleting applications with confirmation.
- Searching by company name.
- Filtering by application status.
- Combining search and status filters.
- Validating empty and whitespace-only form inputs.
- Verifying MongoDB data persistence after refreshing the page.
- Checking frontend behavior when the backend server is unavailable.

## Repository

GitHub: https://github.com/sivaraj-149/2.-placement-tracker

## Author

Siva raj J

Developed as a MERN Stack project for a Software Developer assessment.

## Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### Add Application
![Add Application](screenshots/Add-application.png)

### Application List
![Application List](screenshots/Application-list.png)

### Validation
![Validation](screenshots/Validation.png)