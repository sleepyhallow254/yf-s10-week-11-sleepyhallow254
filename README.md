# Week 11: Community Hub

## Author
- **Name:** Sleepy Hallow
- **GitHub:** [@sleepyhallow254](https://github.com/sleepyhallow254)
- **Date:** april 29, 2026

## Project Description
Community Hub is a full-stack Express.js backend application that provides a RESTful API for a community-driven platform. Users can register, authenticate, create and manage posts, comment on posts, and interact with other community members. The application features JWT-based authentication, role-based access control (user/admin), and comprehensive error handling. This project demonstrates best practices in building scalable Node.js applications with MongoDB.

## Technologies Used
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Security:** Helmet, CORS
- **HTTP Logging:** Morgan
- **Environment Variables:** dotenv
- **Node.js Version:** 14+

## Features
- **User Authentication:** Register and login with secure password hashing
- **JWT Authorization:** Protect routes with bearer token authentication
- **User Profiles:** View user information and retrieve user-specific posts
- **Post Management:** Create, read, update, and delete posts with full CRUD operations
- **Commenting System:** Add and delete comments on posts
- **Like Functionality:** Users can like posts to show engagement
- **Role-Based Access Control:** Admin-only operations (force delete posts)
- **Advanced Filtering:** Search posts by author, content, and tags with sorting options
- **Pagination:** Efficient data retrieval with page and limit parameters
- **Error Handling:** Centralized error handler with meaningful error messages
- **Data Validation:** Mongoose schema validation for all data models

## How to Run

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cluster)
- npm or yarn

### Installation
1. Clone this repository
   ```bash
   git clone https://github.com/sleepyhallow254/yf-s10-week-11-sleepyhallow254.git
   cd yf-s10-week-11-sleepyhallow254
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure environment variables
   ```bash
   copy .env.example .env
   ```
   - Update `MONGODB_URI` with your local MongoDB or Atlas connection string
   - Update `JWT_SECRET` with a secure secret key

4. Start the server
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`

5. Verify the server is running
   ```bash
   curl http://localhost:3000/health
   ```

### Development Mode
```bash
npm run dev
```
Uses nodemon for automatic restart on file changes.

## API Endpoints

### Health Check
- `GET /health` - Server status

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/me` - Get current authenticated user (requires auth)

### Posts
- `GET /api/posts` - Get all posts (with filtering, sorting, pagination)
- `GET /api/posts/:id` - Get a single post by ID
- `POST /api/posts` - Create a new post (requires auth)
- `PUT /api/posts/:id` - Update a post (requires auth, owner only)
- `DELETE /api/posts/:id` - Delete a post (requires auth, owner only)
- `POST /api/posts/:id/like` - Like a post (requires auth)
- `DELETE /api/posts/:id/force` - Force delete a post (requires auth, admin only)

### Comments
- `GET /api/posts/:postId/comments` - Get all comments for a post
- `POST /api/posts/:postId/comments` - Add a comment to a post (requires auth)
- `DELETE /api/posts/:postId/comments/:commentId` - Delete a comment (requires auth)

### Users
- `GET /api/users/me` - Get current user profile (requires auth)
- `PUT /api/users/me` - Update current user profile (requires auth)
- `GET /api/users/:id/posts` - Get all posts by a specific user (requires auth)

## Lessons Learned
- **Express Middleware Pattern:** Understanding how middleware chains work and the importance of middleware ordering
- **JWT Authentication:** Implementing secure token-based authentication and authorization flows
- **MongoDB & Mongoose:** Working with document-based databases, schema validation, and virtual relationships
- **Error Handling:** Building centralized error handlers and consistent API error responses
- **Password Security:** Implementing bcryptjs for secure password hashing and comparison
- **RESTful API Design:** Following REST conventions for clean, intuitive API endpoints
- **Environment Configuration:** Managing sensitive data through environment variables
- **Database Connection Resilience:** Handling connection errors gracefully without crashing the server
- **Role-Based Access Control:** Implementing permission-based route protection

## Challenges Faced
- **MongoDB Connection Issues:** Initial connection failures when using external Atlas clusters with network restrictions - solved by configuring local MongoDB and updating connection strings
- **Middleware Ordering:** Route order conflicts when mounting comments routes - resolved by ensuring comments routes are mounted before general API routes
- **Token Expiry Handling:** Implementing proper error handling for expired JWT tokens - solved with specific error detection and user-friendly messages
- **Password Field Privacy:** Preventing password fields from being exposed in API responses - fixed using Mongoose's `select: false` option and explicit field selection
- **Virtual Population:** Setting up comment relationships using Mongoose virtual populate - resolved by understanding the foreign key relationships between models
- **Validation Error Messages:** Providing meaningful error messages from Mongoose validation - achieved by mapping validation errors to human-readable format

## Project Structure
```
src/
├── app.js                    # Express app configuration
├── config/
│   └── database.js          # MongoDB connection
├── controllers/             # Route handlers
│   ├── authController.js
│   ├── postsController.js
│   ├── commentsController.js
│   └── usersController.js
├── middleware/              # Custom middleware
│   ├── auth.js             # JWT protection
│   └── errorHandler.js     # Error handling
├── models/                  # Mongoose schemas
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
└── routes/                  # API routes
    ├── auth.js
    ├── posts.js
    ├── comments.js
    └── users.js
server.js                    # Entry point
package.json               # Dependencies
README.md                  # This file
```

## Live Demo
[View on GitHub](https://github.com/sleepyhallow254/yf-s10-week-11-sleepyhallow254)

