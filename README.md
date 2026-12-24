Game Library

Project Description

Game Library is a full-stack web application developed to help users explore, discover, and manage video games.

The application allows users to browse games, search and filter games, create accounts, log in, and manage their own game entries.

The project was developed in two milestones, starting with a React frontend and evolving into a full-stack MERN application connected to a MongoDB database.

Technologies Used

Milestone 1

- React
- Vite
- JavaScript
- React Router
- HTML
- CSS

Milestone 2

- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- Session-based Authentication
- HTTP Cookies
- CSS

Main Features

- Responsive user interface.
- Home page and navigation bar.
- User registration and login.
- About page.
- Displaying games from MongoDB.
- Adding new games.
- Editing and deleting games.
- Searching for games.
- Filtering and sorting games.
- User authentication and session management.
- Owner-based authorization: users can edit or delete only their own games.

Project Structure

- "backend/" – Backend application.
- "public/" – Public assets.
- "src/" – React frontend source code.
- "package.json" – Frontend dependencies and scripts.
- "README.md" – Project documentation.

Team Members & Contributions

Student 1: Zaid Emran Al-Shahrouri

Milestone 1

- React project setup and React Router.
- Header and navigation.
- Login, Register, and About pages.
- Reviewing and merging code.
- Publishing the React frontend on Render.
- Uploading the Milestone 1 submission to Moodle.

Milestone 2

- Developing the React frontend.
- Updating Login and Register pages.
- Connecting React to the Express API.
- Fetching games from MongoDB.
- Connecting Add, Edit, and Delete operations.
- Implementing Loading, Success, Error, and Empty states.
- Displaying edit and delete options for game owners.
- Deploying the React frontend as a Render Static Site.

Student 2: Bashar Abdallah Al-Hiary

Milestone 1

- Preparing mock game data.
- Displaying games using Cards.
- Implementing search, filtering, and sorting.
- Responsive CSS design.

Milestone 2

- Developing the backend using Node.js and Express.js.
- Setting up MongoDB and Mongoose.
- Creating User and Game schemas.
- Developing REST API and CRUD operations.
- Implementing registration, login, and logout.
- Implementing password hashing.
- Implementing session-based authentication using HTTP Cookies.
- Implementing owner authorization.
- Deploying the Express API as a Render Web Service.
- Configuring the hosted database and environment variables.

Shared Responsibilities – Milestone 2

- Testing the complete application.
- Configuring CORS and cookies.
- Integrating the frontend and backend.
- Reviewing GitHub contributions.
- Debugging and resolving integration issues.

Live Demo

Frontend – Live Website:

https://game-library-frontend-e2kf.onrender.com

Backend API

The backend server is deployed on Render.

Backend Server:

https://game-library-gdkq.onrender.com

Games API Endpoint:

https://game-library-gdkq.onrender.com/api/games

The Games API endpoint returns game data in JSON format.

GitHub Repository

https://github.com/zaidemranshahrouri-stack/game-library

Installation and Setup

Frontend

1. Clone the repository:
   
   "git clone https://github.com/zaidemranshahrouri-stack/game-library.git"

2. Navigate to the project folder:
   
   "cd game-library"

3. Install dependencies:
   
   "npm install"

4. Start the development server:
   
   "npm run dev"

Backend

1. Navigate to the backend folder:
   
   "cd backend"

2. Install backend dependencies:
   
   "npm install"

3. Configure the required environment variables in a ".env" file.

4. Start the backend using the development command configured in the backend "package.json".

Note: Environment variables and secrets must not be committed to GitHub.

Project Status

- Milestone 1 – Frontend Development: Completed.
- Milestone 2 – Full-Stack MERN Application: Developed and deployed.