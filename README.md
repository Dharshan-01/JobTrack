# JobTrack – Smart Job Application Tracker

A full-stack MERN application that helps students, fresh graduates, and job seekers manage job applications, track recruitment progress, monitor upcoming interviews, and analyze their job search performance through an interactive dashboard.

**Live Demo:** https://jobtrack-1-ficd.onrender.com

**GitHub Repository:** https://github.com/Dharshan-01/JobTrack

---

## 📌 Project Overview

JobTrack is a centralized job application management platform designed to simplify and organize the job search process.

Managing multiple job applications across different companies can become difficult. JobTrack addresses this problem by providing a single platform where users can maintain application records, monitor recruitment statuses, schedule upcoming interviews, and review their job search progress.

The application features a modern, responsive dashboard with data retrieved from MongoDB through REST APIs.

## ✨ Features

### 1. Dashboard
- Welcome section with a quick overview.
- Total job applications.
- Applied, Interview, Selected, and Rejected statistics.
- Application progress visualization.
- Selection rate and interview rate.
- Recent job application activity.
- Upcoming interview overview.
- Quick action to add applications.

### 2. Application Management
- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search by company name, job role, and location.
- Filter applications by recruitment status.
- Track company, role, location, salary, application date, status, interview date, and notes.

### 3. Upcoming Rounds
- View scheduled upcoming interviews.
- Display company and job role details.
- Sort interviews by scheduled date.
- Identify upcoming interview opportunities.

### 4. Statistics
- Total application analytics.
- Application status distribution.
- Selection rate.
- Interview conversion rate.
- Visual representation of job search progress.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| CSS3 | Styling and responsive UI |
| Lucide React | Icons |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling and integration |
| Axios | Frontend API communication |

## 🏗️ Application Architecture

JobTrack follows a client-server architecture using the MERN stack.

```text
             USER
               |
               v
        REACT FRONTEND
          (Vite + CSS)
               |
               | Axios HTTP Requests
               v
        EXPRESS REST API
               |
               v
          NODE.JS SERVER
               |
               v
          MONGOOSE ODM
               |
               v
             MONGODB
```

### Application Workflow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Controllers process application data using Mongoose.
5. MongoDB stores and retrieves job application records.
6. The backend returns JSON responses to the frontend.
7. React updates the interface based on the API responses.

## 📂 Project Structure

```text
JobTrack/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── jobController.js
│   ├── models/
│   │   └── job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── server.js
│   └── package.json
│
├── Screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   ├── upcoming-rounds.png
│   ├── statistics.png
│   └── code0/
│
├── .gitignore
├── .env.example
└── README.md
```

## 🗄️ Database Structure

**Collection: `jobs`**

The application uses Mongoose to define and manage job application records.

| Field | Data Type | Description |
|---|---|---|
| company | String | Company name |
| role | String | Job position |
| location | String | Job location |
| salary | Number | Salary information |
| status | String | Application status |
| appliedDate | Date | Application date |
| nextRoundDate | Date | Scheduled interview date |
| notes | String | Additional information |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Last modification timestamp |

### Supported Application Statuses

- Applied
- Interview
- Selected
- Rejected

## 🔗 REST API Endpoints

**Local Base URL:** `http://localhost:5000/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all applications |
| GET | `/api/jobs/:id` | Retrieve an application by ID |
| POST | `/api/jobs` | Create a new application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

### API Health Check

`GET /`

Returns the backend server status.

### API Testing

The REST API endpoints were tested using **Postman**.

The API testing process included:
- Sending GET requests to retrieve job applications.
- Sending POST requests to create new applications.
- Sending PUT requests to update existing records.
- Sending DELETE requests to remove records.
- Checking API responses and verifying the returned data.

The API testing helped verify the backend endpoints and their interaction with the database.

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Dharshan-01/JobTrack.git

cd JobTrack
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api/jobs
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🚀 Deployment

The application is deployed using Render, with MongoDB configured as the database.

### Backend Deployment

1. Create a Render Web Service connected to the GitHub repository.
2. Set the backend directory as the root directory.
3. Configure the build command:

```bash
npm install
```

4. Configure the start command:

```bash
npm start
```

5. Add the required environment variable:

```env
MONGODB_URI=your_mongodb_connection_string
```

Render provides the `PORT` environment variable automatically.

### Frontend Deployment

1. Create a Render Static Site connected to the repository.
2. Set the frontend directory as the root directory.
3. Configure the build command:

```bash
npm install && npm run build
```

4. Set the publish directory:

```text
dist
```

5. Configure the backend API URL:

```env
VITE_API_URL=https://your-backend.onrender.com/api/jobs
```

Replace the example URL with the actual deployed backend API URL.

Redeploy the frontend after changing environment variables.

## 🧪 Testing and Validation

The backend REST API endpoints were independently tested using Postman.

### API Testing

| Test Case | HTTP Method | Expected Operation |
|---|---|---|
| Retrieve all applications | GET | Return saved applications |
| Retrieve application by ID | GET | Return the requested record |
| Create application | POST | Save a new application |
| Update application | PUT | Update an existing record |
| Delete application | DELETE | Remove the selected record |

### Application Testing Checklist

The following workflows are important for validating the complete application:

- Creating new job applications.
- Retrieving saved applications from MongoDB.
- Updating existing application details.
- Deleting application records.
- Searching and filtering applications.
- Checking dashboard statistics against stored records.
- Verifying upcoming interview dates.
- Validating required form fields.
- Checking API responses and error handling.
- Refreshing the application and verifying data persistence.

## 📸 Application Screenshots

### Dashboard

![JobTrack Dashboard](Screenshots/dashboard.png)

### Application Management

![JobTrack Applications](Screenshots/applications.png)

### Upcoming Interview Rounds

![JobTrack Upcoming Rounds](Screenshots/upcoming-rounds.png)

### Statistics

![JobTrack Statistics](Screenshots/statistics.png)

## 🤖 AI-Assisted Development – Code0

During the development and review of JobTrack, I used the **Code0 VS Code Extension by Frigga Cloud Labs** as an AI-assisted development tool.

Code0 supported my development workflow by helping me understand the project architecture, trace application workflows, review backend APIs, investigate integration issues, and organize testing activities.

### Development Activities

#### 1. Project Architecture Analysis

**Code0 assistance:**
- Used Code0 to analyze the MERN project structure.
- Explored frontend components, backend modules, API routes, and database integration.

**Independent verification:**
- Reviewed the identified source files.
- Traced the communication between frontend and backend modules.

**Outcome:**
- Improved understanding of the overall application architecture and component responsibilities.

#### 2. Feature Mapping

**Code0 assistance:**
- Used Code0 to understand the job application creation and management workflow.
- Examined the communication between React, Axios, Express, Mongoose, and MongoDB.

**Independent verification:**
- Created test job applications.
- Checked the data flow between the frontend and backend.

**Outcome:**
- Improved understanding of how application data moves through the full-stack system.

#### 3. Backend API Development and Review

**Code0 assistance:**
- Used Code0 to review REST API implementation and backend logic.
- Examined CRUD operations, request handling, and API responses.

**Independent verification:**
- Independently tested the REST API endpoints using Postman.
- Verified GET, POST, PUT, and DELETE operations.

**Outcome:**
- Gained a better understanding of API implementation and independently verified the backend endpoints.

#### 4. Frontend and Backend Integration Review

**Code0 assistance:**
- Used Code0 to investigate API configuration and request handling.
- Reviewed frontend-backend integration and potential deployment issues.

**Independent verification:**
- Checked API communication through browser testing.
- Reviewed application behavior using the deployed application.

**Outcome:**
- Improved understanding of frontend-backend communication and deployment configuration.

#### 5. Testing and Code Improvement

**Code0 assistance:**
- Used Code0 to organize testing scenarios for major application workflows.
- Reviewed potential issues and areas for code improvement.

**Independent verification:**
- Executed API tests using Postman.
- Reviewed application functionality and data handling.

**Outcome:**
- Improved the testing approach and gained confidence in independently verifying the application.

### Overall AI Development Experience

Code0 served as an AI-assisted development companion throughout the development and review of JobTrack.

It helped me understand the codebase, explore implementation approaches, investigate potential issues, and organize testing activities.

I independently reviewed and verified the relevant implementation and testing results rather than relying solely on AI-generated suggestions.

Screenshots demonstrating Code0 usage are included in the project repository.

## ⚠️ Known Limitations

- The current application is designed for a single workspace and does not include user authentication.
- Interview scheduling currently uses a date field rather than separate interview-round entities.
- Application statistics are calculated on the frontend using retrieved database records.
- The current upcoming-rounds view focuses on future dates associated with applications having Interview status.
- A public deployment requires configuring the frontend API URL and backend environment variables.

## 🚀 Future Enhancements

- User authentication and personalized dashboards.
- Multiple interview rounds per application.
- Email reminders for upcoming interviews.
- Advanced monthly and job-type analytics.
- Export application records to CSV or PDF.

## 👨‍💻 Author

**Dharshna Kumar K S**

Software Developer | AI/ML Enthusiast

- GitHub: https://github.com/Dharshan-01

## 📄 License

This project is developed as part of a practical MERN stack software development assessment.

---

**Built with React, Node.js, Express.js, and MongoDB.**