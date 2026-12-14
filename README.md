# Task Management System (Node.js and MongoDB)

A REST API to create, view, update, delete, search, filter and sort tasks. All tasks are stored in MongoDB, so the data stays after the server restarts.

**Live API:** https://your-app-name.onrender.com

**GitHub repository:** https://github.com/priya-07-G/task-management-system

---

## Features

- Create, view, update and delete tasks
- Filter by status and priority
- Search by title
- Sort by creation date or due date
- Task summary (total, pending, in progress, completed)
- Input validation with clear error messages
- Correct HTTP status codes
- Error handling for invalid IDs and missing tasks

---

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Nodemon
- Postman
- Git and GitHub
- Render (hosting)

---

## Task Fields

| Field | Type | Notes |
|-------|------|-------|
| `_id` | ObjectId | Generated automatically |
| `title` | String | Required |
| `description` | String | Optional |
| `status` | String | Pending (default), In Progress, Completed |
| `priority` | String | Low, Medium (default), High |
| `dueDate` | Date | Optional |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Updated automatically |

---

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Replace a whole task |
| PATCH | `/api/tasks/:id` | Update some fields of a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks?status=Pending` | Filter by status |
| GET | `/api/tasks?priority=High` | Filter by priority |
| GET | `/api/tasks?search=assignment` | Search by title |
| GET | `/api/tasks?sort=latest` | Sort (latest, oldest, dueDate) |
| GET | `/api/tasks/stats` | Task summary |

### Sample request body

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Successful request |
| 201 | Task created successfully |
| 400 | Invalid request or input |
| 404 | Task not found |
| 500 | Internal server error |

---

## Setup Steps

1. Clone the repository:

   ```
   git clone https://github.com/priya-07-G/task-management-system.git
   ```

2. Go into the project folder:

   ```
   cd task-management-system
   ```

3. Install the packages:

   ```
   npm install
   ```

4. Make a `.env` file (copy `.env.example`) and add your own values.

5. Start the server:

   ```
   npm run dev
   ```

6. Open `http://localhost:5000` and test the endpoints in Postman.

---

## Environment Variables

Create a `.env` file in the main folder:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

| Name | Purpose |
|------|---------|
| `PORT` | Port number for the server |
| `MONGO_URI` | MongoDB Atlas connection string |

The `.env` file is not pushed to GitHub. Use `.env.example` as a guide.

---

## Folder Structure

```
task-management-system/
├── config/
│   └── db.js
├── models/
│   └── taskModel.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── postman/
│   └── Task-Management-API.postman_collection.json
├── screenshots/
├── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Postman Collection

The exported collection is in the `postman` folder:
`postman/Task-Management-API.postman_collection.json`

---

## Screenshots

### Successful responses


**post tasks (200)**

![alt text](post.png)

**Get one task (200)**

![alt text](get.png)


**Update task with PATCH (200)**
![alt text](patch.png)

**Delete task (200)**
![alt text](delete.png)

**Task not found (404)**

![alt text](image.png)

---

## AI Usage Note

AI tools were used for ideas, debugging help and explanations. I read and understood the code I submitted.

- Used AI to: (write here, for example "plan the folder structure and explain the controller code")
- Used AI to: (write here, for example "fix the MongoDB connection error")