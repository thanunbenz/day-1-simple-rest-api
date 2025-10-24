# Todo REST API

A simple REST API for managing todos built with Express.js and PostgreSQL.

## Features

- ✅ CRUD operations for todos
- ✅ Input validation
- ✅ PostgreSQL database
- ✅ Connection pooling
- ✅ SQL injection protection

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **pg** - PostgreSQL client for Node.js
- **dotenv** - Environment variables

## Setup

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd day-1-simple-rest-api
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name
```

5. Create database and table:
```sql
CREATE DATABASE expressJsDb;

\c expressJsDb

CREATE TABLE todo (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

6. Start the server:
```bash
npm start
```

Server will run on `http://localhost:3000`

## API Endpoints

### Get all todos
```
GET /api/todos
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Buy milk",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
]
```

### Get todo by ID
```
GET /api/todos/:id
```

### Create new todo
```
POST /api/todos
Content-Type: application/json

{
  "name": "Buy milk"
}
```

### Update todo
```
PUT /api/todos/:id
Content-Type: application/json

{
  "name": "Buy bread"
}
```

### Delete todo
```
DELETE /api/todos/:id
```

## Health Check

```
GET /health
```

Returns `OK` if server is running.

## Project Structure

```
day-1-simple-rest-api/
├── config/
│   └── db.js           # Database configuration
├── controllers/
│   └── todo.js         # Business logic
├── routers/
│   └── todo.js         # API routes
├── .env                # Environment variables (not committed)
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore rules
├── index.js            # Entry point
├── package.json        # Dependencies
└── README.md           # Documentation
```

## Validation Rules

### Name field:
- Required
- Must be string
- Cannot be empty (after trimming)
- Minimum 3 characters
- Maximum 255 characters

### ID parameter:
- Must be a number
- Must be positive

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Server Error

## Future Improvements

- [ ] Add pagination
- [ ] Add filtering and sorting
- [ ] Add authentication (JWT)
- [ ] Add tests (Jest)
- [ ] Add logging (Morgan)
- [ ] Add security middleware (Helmet, CORS, Rate Limiting)
- [ ] Add API documentation (Swagger)

## Author

Created as part of Backend Development learning journey - Day 1

## License

MIT
