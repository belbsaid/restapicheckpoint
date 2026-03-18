# REST API Project - Quick Start Guide

## Project Overview

This is a fully functional REST API for managing users with MongoDB and Mongoose. The API provides CRUD operations for user management.

## ✅ What Has Been Created

### File Structure

```
restapicheckpoint/
├── config/
│   └── .env                 # Environment variables with MongoDB connection
├── models/
│   └── User.js             # Mongoose User schema with validation
├── server.js               # Main server with 4 CRUD routes
├── package.json            # Dependencies: express, mongoose, dotenv
└── README.md              # Detailed documentation
```

### Key Features

- ✅ Environment variables configuration (.env)
- ✅ MongoDB connection with Mongoose
- ✅ User schema with validation (firstName, lastName, email, age)
- ✅ 4 CRUD routes (GET, POST, PUT, DELETE)
- ✅ Error handling and validation
- ✅ Comprehensive comments in all files
- ✅ Timestamps for created/updated records

## 🚀 How to Start the Server

### Option 1: Using npm script

```bash
npm start
```

### Option 2: Direct node command

```bash
node server.js
```

The server will run on **http://localhost:5000**

## 🗂️ MongoDB Setup

### Local MongoDB

Make sure MongoDB is running locally:

```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

### MongoDB Atlas (Cloud)

Update the `.env` file with your connection string:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

## 🧪 Testing with Postman

### 1. Create a User (POST)

```
Method: POST
URL: http://localhost:5000/api/users
Content-Type: application/json

Body:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "age": 28
}

Expected: 201 Created
```

### 2. Get All Users (GET)

```
Method: GET
URL: http://localhost:5000/api/users

Expected: 200 OK
Response: Array of all users
```

### 3. Update a User (PUT)

```
Method: PUT
URL: http://localhost:5000/api/users/{userId}
Content-Type: application/json

Body:
{
  "firstName": "Jane",
  "age": 29
}

Expected: 200 OK
```

### 4. Delete a User (DELETE)

```
Method: DELETE
URL: http://localhost:5000/api/users/{userId}

Expected: 200 OK
```

## 📋 Code Comments

All code files are fully commented:

- **models/User.js** - Schema definition with field descriptions
- **server.js** - Middleware, routes, and error handling explained
- **config/.env** - Configuration variables with examples

## 🔍 Code Quality Features

- ✅ Input validation
- ✅ Email uniqueness check
- ✅ MongoDB ObjectId validation
- ✅ Error handling for all scenarios
- ✅ Proper HTTP status codes
- ✅ JSON response formatting
- ✅ Timestamps on documents

## 📝 Environment Variables

Edit `config/.env` to customize:

- `MONGODB_URI` - Database connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)

## 🐛 Troubleshooting

### Connection Error

- Check if MongoDB is running
- Verify MONGODB_URI in .env

### Port Already in Use

- Change PORT in .env
- Or kill process on port 5000

### Email Already Exists

- The API prevents duplicate emails
- Use a different email address

## ✨ Next Steps

1. Start the server: `npm start`
2. Open Postman
3. Test the 4 routes as documented in README.md
4. Verify data in MongoDB using MongoDB Compass or Atlas

---

**Project Status:** ✅ Complete and Ready for Testing
