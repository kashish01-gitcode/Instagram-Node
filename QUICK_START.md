# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
The `.env` file should already be configured with default values. You can modify it if needed:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017
JWT_SECRET=instagram_clone_jwt_secret_key_2024_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
brew services start mongodb-community
```

### 4. Create Uploads Directory
```bash
mkdir uploads
```

### 5. Start the Server
```bash
npm run dev
```

The server should now be running at `http://localhost:5000`

## 🧪 Test the API

### Method 1: Using Postman
1. Import the `postman_collection.json` file into Postman
2. Start testing the endpoints!

### Method 2: Using cURL

#### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"johndoe\",\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

Save the token from the response!

#### Create a Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"imageUrl\":\"https://picsum.photos/800/600\",\"caption\":\"My first post!\"}"
```

#### Get Feed
```bash
curl -X GET http://localhost:5000/api/posts/feed \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📊 Verify Installation

Visit `http://localhost:5000/api/health` in your browser. You should see:

```json
{
  "success": true,
  "message": "Instagram Backend API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🎯 Next Steps

1. **Test Authentication**: Register and login to get your JWT token
2. **Create Posts**: Use your token to create posts
3. **Follow Users**: Create multiple users and test follow/unfollow
4. **Interact**: Test likes and comments
5. **Explore Feed**: See posts from users you follow

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is installed and running
- Check if the connection string in `.env` is correct
- Try: `mongodb://127.0.0.1:27017/instagram-clone` if localhost doesn't work

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using port 5000:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  ```

### Module Not Found Error
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/signup | Register new user | ❌ |
| POST | /api/auth/login | Login user | ❌ |
| GET | /api/auth/me | Get current user | ✅ |
| POST | /api/posts | Create post | ✅ |
| GET | /api/posts/feed | Get feed | ✅ |
| GET | /api/posts/:id | Get post | ❌ |
| PUT | /api/posts/:id | Update post | ✅ |
| DELETE | /api/posts/:id | Delete post | ✅ |
| POST | /api/posts/:postId/like | Like post | ✅ |
| DELETE | /api/posts/:postId/like | Unlike post | ✅ |
| GET | /api/posts/:postId/likes | Get likes | ❌ |
| POST | /api/posts/:postId/comments | Add comment | ✅ |
| GET | /api/posts/:postId/comments | Get comments | ❌ |
| DELETE | /api/users/comments/:commentId | Delete comment | ✅ |
| GET | /api/users/:username | Get profile | ❌ |
| GET | /api/users/:username/posts | Get user posts | ❌ |
| POST | /api/users/:userId/follow | Follow user | ✅ |
| DELETE | /api/users/:userId/follow | Unfollow user | ✅ |
| GET | /api/users/:userId/followers | Get followers | ❌ |
| GET | /api/users/:userId/following | Get following | ❌ |

## 💡 Tips

1. **Save Your Token**: After login, save the JWT token to use in subsequent requests
2. **Use Postman Variables**: Set `{{token}}` variable in Postman for easier testing
3. **Check Logs**: The server logs all requests in development mode
4. **Database GUI**: Use MongoDB Compass to view your data visually
5. **Test Pagination**: Add `?page=1&limit=10` to paginated endpoints

Happy coding! 🎉

