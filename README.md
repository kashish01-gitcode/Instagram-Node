# Instagram Clone Backend API

A full-featured Instagram clone backend built with Node.js, Express, and MongoDB. This API provides all the essential features of Instagram including user authentication, posts, likes, comments, and follow/unfollow functionality.

## 🚀 Features

- **User Authentication**
  - User registration with validation
  - Login with JWT token generation
  - Password hashing with bcrypt
  - Protected routes with JWT middleware

- **Posts Management**
  - Create, read, update, and delete posts
  - Image URL storage
  - Caption support
  - Get user feed from followed users

- **Social Interactions**
  - Like/Unlike posts
  - Comment on posts
  - Delete comments
  - View post likes and comments

- **User Relationships**
  - Follow/Unfollow users
  - Get followers list
  - Get following list
  - View user profiles

- **Additional Features**
  - Input validation with express-validator
  - Global error handling
  - Pagination support
  - RESTful API design
  - MongoDB indexes for performance

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd instagram-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

4. **Create uploads directory** (for file uploads)
```bash
mkdir uploads
```

5. **Start MongoDB**

Make sure MongoDB is running on your system:
```bash
# For Windows
net start MongoDB

# For macOS/Linux
sudo systemctl start mongod
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Routes

#### Register User
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "bio": "Hello, I'm John!",
  "profilePicture": "https://example.com/avatar.jpg"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Post Routes

#### Create Post
```http
POST /api/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "imageUrl": "https://example.com/image.jpg",
  "caption": "Beautiful sunset!"
}
```

#### Get Feed
```http
GET /api/posts/feed?page=1&limit=10
Authorization: Bearer <token>
```

#### Get Single Post
```http
GET /api/posts/:postId
```

#### Update Post
```http
PUT /api/posts/:postId
Authorization: Bearer <token>
Content-Type: application/json

{
  "caption": "Updated caption"
}
```

#### Delete Post
```http
DELETE /api/posts/:postId
Authorization: Bearer <token>
```

### Like Routes

#### Like Post
```http
POST /api/posts/:postId/like
Authorization: Bearer <token>
```

#### Unlike Post
```http
DELETE /api/posts/:postId/like
Authorization: Bearer <token>
```

#### Get Post Likes
```http
GET /api/posts/:postId/likes?page=1&limit=20
```

### Comment Routes

#### Add Comment
```http
POST /api/posts/:postId/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Great photo!"
}
```

#### Get Post Comments
```http
GET /api/posts/:postId/comments?page=1&limit=20
```

#### Delete Comment
```http
DELETE /api/users/comments/:commentId
Authorization: Bearer <token>
```

### User Routes

#### Get User Profile
```http
GET /api/users/:username
```

#### Get User Posts
```http
GET /api/users/:username/posts?page=1&limit=10
```

#### Follow User
```http
POST /api/users/:userId/follow
Authorization: Bearer <token>
```

#### Unfollow User
```http
DELETE /api/users/:userId/follow
Authorization: Bearer <token>
```

#### Get Followers
```http
GET /api/users/:userId/followers?page=1&limit=20
```

#### Get Following
```http
GET /api/users/:userId/following?page=1&limit=20
```

## 📊 Database Schema

### Users Collection
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  bio: String,
  profilePicture: String,
  followers: [ObjectId],
  following: [ObjectId],
  followersCount: Number,
  followingCount: Number,
  postsCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Posts Collection
```javascript
{
  userId: ObjectId (ref: User),
  imageUrl: String (required),
  caption: String,
  likes: [ObjectId],
  likesCount: Number,
  commentsCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Comments Collection
```javascript
{
  postId: ObjectId (ref: Post),
  userId: ObjectId (ref: User),
  content: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Authentication

This API uses JWT (JSON Web Tokens) for authentication. After successful login or registration, you'll receive a token that must be included in the Authorization header for protected routes:

```
Authorization: Bearer <your-token-here>
```

## ✅ Validation Rules

### User Registration
- **Username**: 3-30 characters, alphanumeric + underscore
- **Email**: Valid email format
- **Password**: Minimum 6 characters, must contain letters and numbers
- **Bio**: Maximum 150 characters

### Posts
- **Image URL**: Required, valid URL format
- **Caption**: Optional, maximum 2000 characters

### Comments
- **Content**: Required, 1-500 characters

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## 🛡️ Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- Duplicate key errors
- Cast errors (invalid ObjectId)
- General server errors

## 🧪 Testing

You can test the API using:
- Postman (import `postman_collection.json`)
- cURL commands
- Any HTTP client

## 📁 Project Structure

```
instagram-backend/
│
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.js
│   │   ├── jwt.js
│   │   └── constants.js
│   │
│   ├── models/              # Mongoose models
│   │   ├── User.model.js
│   │   ├── Post.model.js
│   │   ├── Comment.model.js
│   │   ├── Like.model.js
│   │   └── Follow.model.js
│   │
│   ├── controllers/         # Route controllers
│   │   ├── auth.controller.js
│   │   ├── post.controller.js
│   │   ├── like.controller.js
│   │   ├── comment.controller.js
│   │   └── user.controller.js
│   │
│   ├── services/            # Business logic
│   │   ├── auth.service.js
│   │   ├── post.service.js
│   │   ├── user.service.js
│   │   └── feed.service.js
│   │
│   ├── routes/              # API routes
│   │   ├── auth.routes.js
│   │   ├── post.routes.js
│   │   ├── user.routes.js
│   │   └── index.js
│   │
│   ├── middleware/          # Custom middleware
│   │   ├── auth.middleware.js
│   │   ├── validation.middleware.js
│   │   ├── error.middleware.js
│   │   └── upload.middleware.js
│   │
│   ├── utils/               # Utility functions
│   │   ├── jwt.util.js
│   │   ├── password.util.js
│   │   ├── response.util.js
│   │   └── validators.js
│   │
│   ├── app.js               # Express app setup
│   └── server.js            # Server entry point
│
├── uploads/                 # Uploaded files directory
├── .env                     # Environment variables
├── .env.example             # Example env file
├── .gitignore
├── package.json
└── README.md
```

## 🚧 Future Enhancements

- [ ] Add real-time notifications using Socket.io
- [ ] Implement image upload to cloud storage (AWS S3, Cloudinary)
- [ ] Add direct messaging functionality
- [ ] Implement stories feature
- [ ] Add hashtag support
- [ ] Implement search functionality
- [ ] Add user blocking feature
- [ ] Implement post reporting
- [ ] Add email verification
- [ ] Implement password reset

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Your Name

## 🙏 Acknowledgments

- Express.js for the web framework
- MongoDB for the database
- JWT for authentication
- bcryptjs for password hashing

