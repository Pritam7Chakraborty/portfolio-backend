# Pritam's Portfolio - Backend API

This is the backend server for my personal portfolio. It's a RESTful API built with **Node.js, Express, and MongoDB** that provides all the necessary data and authentication for the frontend application.

**➡️ [Live API URL](https://your-api-url.onrender.com)** | **➡️ [Frontend Repository](https://github.com/Pritam7Chakraborty/portfolio-frontend)**

---

## ✨ Key Features & API Endpoints

- **Project Management:** Full CRUD (Create, Read, Update, Delete) API for portfolio projects.
  - `GET /api/projects` - Fetch all projects (with pagination).
  - `GET /api/projects/:id` - Fetch a single project.
  - `POST /api/projects` - Create a new project (Protected).
  - `PUT /api/projects/:id` - Update a project (Protected).
  - `DELETE /api/projects/:id` - Delete a project (Protected).

- **Secure User Authentication:**
  - `POST /api/auth/register` - Register a new admin user.
  - `POST /api/auth/login` - Authenticate and receive a JSON Web Token (JWT).

- **Protected Routes:** Custom middleware verifies JWTs to secure sensitive endpoints.

- **Contact Form:**
  - `POST /api/contact` - Endpoint to handle and save messages from the contact form.

- **Automated Admin Creation:** A server-side script automatically creates the initial admin user from environment variables if no users exist in the database.

---

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcryptjs

---

## 🛠️ Running Locally

To get a local copy up and running, follow these steps.

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/Pritam7Chakraborty/portfolio-backend.git](https://github.com/Pritam7Chakraborty/portfolio-backend.git)
    cd portfolio-backend
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up Environment Variables:**
    - Create a `.env` file in the root of the backend folder.
    - Add the following variables, replacing the values with your own:
      ```
      MONGO_URI=your_mongodb_connection_string
      JWT_SECRET=your_super_secret_key
      ADMIN_USERNAME=your_admin_username
      ADMIN_PASSWORD=your_admin_password
      ```

4.  **Run the server:**
    ```sh
    npm start
    ```