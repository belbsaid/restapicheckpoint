# REST API Checkpoint - User Management API

A REST API built with Node.js, Express, and Mongoose for managing users in a MongoDB database.

## Project Structure

```
restapicheckpoint/
├── config/
│   └── .env                 # Environment variables
├── models/
│   └── User.js             # Mongoose User schema and model
├── server.js               # Main server file with all routes
├── package.json            # Project dependencies
└── README.md              # This file
```

## Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure MongoDB connection:**
   - Edit `config/.env` file
   - For local MongoDB: `MONGODB_URI=mongodb://localhost:27017/restapi_checkpoint`
   - For MongoDB Atlas: `MONGODB_URI=mongodb+srv://username:password@clustername.mongodb.net/database_name`

## Running the Server

Start the server using:

```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### 1. GET /api/users

**Description:** Retrieve all users from the database

**Response:**

```json
{
  "message": "Users retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "age": 28,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### 2. POST /api/users

**Description:** Create a new user in the database

**Request Body:**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "age": 28
}
```

**Response (201 Created):**

```json
{
  "message": "User created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 28,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 3. PUT /api/users/:id

**Description:** Update an existing user by ID

**Parameters:**

- `id` (URL parameter): User's MongoDB ObjectId

**Request Body:**

```json
{
  "firstName": "Jane",
  "age": 29
}
```

**Response (200 OK):**

```json
{
  "message": "User updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 29,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

### 4. DELETE /api/users/:id

**Description:** Remove a user from the database by ID

**Parameters:**

- `id` (URL parameter): User's MongoDB ObjectId

**Response (200 OK):**

```json
{
  "message": "User deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 28,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## Testing with Postman

### Prerequisites

- Download and install [Postman](https://www.postman.com/downloads/)
- Ensure MongoDB is running locally or MongoDB Atlas is accessible

### Test Steps

#### 1. Create a New User (POST)

- **Method:** POST
- **URL:** `http://localhost:5000/api/users`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 28
  }
  ```
- **Expected Status:** 201 Created

#### 2. Get All Users (GET)

- **Method:** GET
- **URL:** `http://localhost:5000/api/users`
- **Expected Status:** 200 OK
- **Response:** List of all users

#### 3. Update a User (PUT)

- **Method:** PUT
- **URL:** `http://localhost:5000/api/users/{user_id}`
  - Replace `{user_id}` with an actual user ID from the GET response
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "firstName": "Jane",
    "age": 29
  }
  ```
- **Expected Status:** 200 OK

#### 4. Delete a User (DELETE)

- **Method:** DELETE
- **URL:** `http://localhost:5000/api/users/{user_id}`
  - Replace `{user_id}` with an actual user ID
- **Expected Status:** 200 OK

## Validation Rules

- **firstName:** Required, trimmed string
- **lastName:** Required, trimmed string
- **email:** Required, unique, valid email format, lowercase
- **age:** Optional, must be between 1 and 120

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `400 Bad Request` - Missing or invalid data
- `404 Not Found` - User not found
- `409 Conflict` - Email already exists
- `500 Internal Server Error` - Server errors

## Environment Variables

Configure these in `config/.env`:

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Notes

- All timestamps are in ISO 8601 format
- MongoDB ObjectId is automatically generated for each user
- Email addresses are case-insensitive and must be unique
- All database operations include proper error handling and validation
