# Job Recruitment Platform

This is a full-stack web application designed to connect recruiters with potential job candidates. The platform provides distinct functionalities for two main roles: Job Seekers and Recruiters.

## Features

### For Job Seekers
- **Authentication:** Secure registration and login system.
- **Profile Management:** Create and update a personal profile with skills, experience, and other relevant information.
- **Job Search:** Browse and search for available job listings.
- **Job Applications:** Apply for jobs directly through the platform.
- **Track Applications:** View the status of all submitted applications.
- **Notifications:** Receive updates on application statuses.
- **Leaderboard:** Gamified feature to encourage engagement.

### For Recruiters
- **Authentication:** Secure registration and login for company representatives.
- **Profile Management:** Create and manage a company profile.
- **Post Jobs:** Create, edit, and manage job listings.
- **View Applicants:** Review a list of candidates who have applied for a specific job.
- **Applicant Details:** View detailed profiles of applicants.
- **Notifications:** Receive alerts for new applications.

## Tech Stack

- **Frontend:**
  - React.js
  - Vite
  - React Router
  - SCSS for styling
  - Context API for state management

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB (assumed, based on Mongoose-like model structure)
  - JWT (JSON Web Tokens) for authentication
  - Passport.js for authentication strategies

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js and npm (or yarn)
- MongoDB instance (local or cloud-based like MongoDB Atlas)
- Postman (optional, for API testing)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd <repository-folder>
    ```

2.  **Set up the Backend:**
    ```sh
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory and add the following environment variables:
    ```env
    PORT=5000
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    ```
    Start the backend server:
    ```sh
    npm start
    ```

3.  **Set up the Frontend:**
    In a new terminal, navigate to the client directory:
    ```sh
    cd client
    npm install
    ```
    Create a `.env` file in the `client` directory and add the following, pointing to your backend server's address:
    ```env
    VITE_API_BASE_URL=http://localhost:5000
    ```
    Start the frontend development server:
    ```sh
    npm run dev
    ```

The application should now be running. Open your browser and navigate to the address provided by Vite (usually `http://localhost:5173`).

## API Testing

The repository includes a Postman collection file: `MDX Final.postman_collection.json`. You can import this file into Postman to easily test the backend API endpoints.
