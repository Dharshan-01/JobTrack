# JobTrack – Smart Job Application Tracker

A full-stack MERN application that helps students, fresh graduates, and job seekers manage job applications, track recruitment progress, monitor upcoming interviews, and analyze their job search performance through an interactive dashboard.

---

## 📌 Project Overview

JobTrack is a centralized job application management platform designed to simplify and organize the job search process.

Managing multiple job applications across different companies can become difficult. JobTrack addresses this problem by providing a single platform where users can maintain application records, monitor recruitment statuses, schedule upcoming interviews, and review their job search progress.

The application features a modern, responsive dashboard with real-time data retrieval from MongoDB through REST APIs.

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

### Project Structure

```text
Job Tracker/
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
├── screenshots/
├── .gitignore
├── .env.example
└── README.md
```

## 🗄️ Database Structure

**Collection:** `jobs`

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

Supported application statuses:
- Applied
- Interview
- Selected
- Rejected

## 🔗 REST API Endpoints

Base URL: `http://localhost:5000/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all applications |
| GET | `/api/jobs/:id` | Retrieve an application by ID |
| POST | `/api/jobs` | Create a new application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

**API Health Check**

`GET /`

Returns the backend server status.

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/JobTrack.git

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

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 🚀 Deploy to Render

Render deploys the frontend and backend as separate services. Push this project to a GitHub repository first, then create both services from that repository.

### 1. Prepare MongoDB

Use MongoDB Atlas or another MongoDB host. Create a database user and configure the database network access to allow connections from Render. Keep the connection string private; Render will store it as an environment variable.

### 2. Deploy the backend

In the Render dashboard, create a **Web Service** with these settings:

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |

Add this environment variable in the service's **Environment** settings:

| Key | Value |
|---|---|
| `MONGODB_URI` | Your MongoDB connection string |

Render provides the `PORT` environment variable automatically. After deployment, verify the backend by opening its service URL; the response should say that the JobTrack API is running.

### 3. Deploy the frontend

Create a **Static Site** using the same GitHub repository:

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

Add this environment variable to the static site's **Environment** settings, replacing the example with your backend's Render URL:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://your-backend.onrender.com/api/jobs` |

`VITE_API_URL` is used when the frontend is built, so save the variable and redeploy the static site after adding or changing it. The frontend defaults to `http://localhost:5000/api/jobs` for local development.

## 🧪 Testing and Validation

The following application workflows should be verified before release:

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

Add your actual application screenshots to the `screenshots/` folder.

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications
![Applications](screenshots/applications.png)

### Upcoming Rounds
![Upcoming Rounds](screenshots/upcoming-rounds.png)

### Statistics
![Statistics](screenshots/statistics.png)

## 🤖 AI-Assisted Development – Code0

Code0 VS Code Extension was used as an AI development assistant during the development process.

The following activities document the intended areas of AI-assisted development. Complete this section with your actual Code0 usage and verification results before submission.

### Development Activities

**1. Project Architecture Analysis**
- Code0 assistance: [Describe the actual prompt and assistance received.]
- Independent verification: [Explain how you reviewed the project structure.]
- Outcome: [Document the result.]

**2. Backend API Development and Review**
- Code0 assistance: [Describe actual API-related assistance.]
- Independent verification: [Explain how you tested the endpoints.]
- Outcome: [Document the result.]

**3. Frontend Component Development**
- Code0 assistance: [Describe actual React or UI assistance.]
- Independent verification: [Explain how you checked the component functionality.]
- Outcome: [Document the result.]

**4. Debugging and Error Handling**
- Code0 assistance: [Describe an actual issue investigated with Code0.]
- Independent verification: [Explain how you reproduced and verified the fix.]
- Outcome: [Document the result.]

**5. Testing and Code Improvement**
- Code0 assistance: [Describe actual testing or refactoring assistance.]
- Independent verification: [Describe the tests performed independently.]
- Outcome: [Document the result.]

*Note: Only retain activities actually performed using Code0. Do not claim unperformed AI-assisted work.*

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
- Cloud deployment and production configuration.
- Export application records to CSV or PDF.

## 👨‍💻 Author

**Dharshna Kumar K S**

Software Developer | AI/ML Enthusiast

GitHub: [YOUR_GITHUB_PROFILE](https://github.com/YOUR_USERNAME)

---

## 📄 License

This project is developed as part of a practical MERN stack software development assessment.



## AI-Assisted Development – Code0

During the development and review of JobTrack, I used the Code0 VS Code extension by Frigga Cloud Labs as an AI-assisted development tool.

Code0 helped me understand the existing project architecture, trace application workflows, review backend APIs, investigate integration issues, and prepare testing plans.

### Development Activities

**1. Project Architecture Analysis**
- Used Code0 to analyze the MERN project structure.
- Reviewed frontend components, backend modules, API routes, and database integration.
- Independently verified the identified files and data flow.

**2. Feature Mapping**
- Used Code0 to trace the complete job application creation workflow.
- Examined communication between React, Axios, Express, Mongoose, and MongoDB.
- Independently verified the workflow by creating a test application.

**3. Backend API Review**
- Used Code0 to review REST API implementations and error handling.
- Examined CRUD operations, validation, and HTTP responses.
- Independently tested API endpoints using [Postman/Thunder Client].

**4. Frontend and Backend Integration Review**
- Used Code0 to investigate API configuration, request handling, and error management.
- Reviewed potential integration and deployment issues.
- Independently verified the application through browser testing.

**5. Testing Plan Preparation**
- Used Code0 to prepare test cases covering major application workflows.
- Executed the test cases independently and recorded the actual results.
- Verified database persistence and frontend functionality.

### Outcome

Code0 served as an AI-assisted development companion throughout the project review process. It helped improve my understanding of the codebase, identify potential issues, and structure testing activities.

All suggested changes and findings were reviewed and independently verified before being accepted.