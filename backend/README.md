# People Management Backend

A Node.js/Express REST API backend for people management with MySQL database.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create Database

Create a MySQL database and user:
```sql
CREATE DATABASE people_management;
USE people_management;

CREATE TABLE people (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure Database Connection

Edit `src/database.js` and update the connection settings:
```javascript
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // your MySQL user
  password: 'root',  // your MySQL password
  database: 'people_management'
});
```

### 4. Run the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Get All People
```
GET /api/people
```

### Get a Single Person
```
GET /api/people/:id
```

### Create a Person
```
POST /api/people
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "123-456-7890"
}
```

### Update a Person
```
PUT /api/people/:id
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "phone": "098-765-4321"
}
```

### Delete a Person
```
DELETE /api/people/:id
```

## Health Check
```
GET /api/health
```
