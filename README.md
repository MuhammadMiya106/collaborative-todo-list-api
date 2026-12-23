# Collaborative To-Do List REST API

A REST API built with Node.js, Express, MongoDB and Mongoose.

## Requirements
- Node.js 18 or later
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup
1. Open this project folder in a terminal.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` to your local or Atlas MongoDB connection string. The local default is:
   `mongodb://127.0.0.1:27017/collaborative_todo`
5. Start the API:
   ```bash
   npm run dev
   ```
6. The API runs at `http://localhost:5000`. The root route returns a health message.

## Environment variables
| Variable | Purpose |
|---|---|
| `PORT` | HTTP server port (default 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `NODE_ENV` | Runtime environment |

Never commit `.env` or database credentials to GitHub.

## Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Retrieve one task |
| PATCH | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

The Postman collection is `postman_collection.json`. An HTTP-client alternative is `api.http`.

## Example request body
```json
{
  "title": "Prepare project report",
  "description": "Write the implementation section",
  "isCompleted": false,
  "dueDate": "2026-12-30T12:00:00.000Z"
}
```

## Response and error behaviour
- `201 Created`: task created.
- `200 OK`: successful read, update, or delete.
- `400 Bad Request`: invalid ID, invalid query, or invalid payload.
- `404 Not Found`: task or route does not exist.
- `500 Internal Server Error`: unexpected server/database error; stack traces are not returned to clients.

## Postman test sequence
1. Run `POST /api/tasks` and copy the returned `_id`.
2. Replace `{{taskId}}` in the collection variables with that ID.
3. Run GET all, GET one, PATCH, and DELETE.
4. Also test an empty title, a title longer than 100 characters, an invalid ID, and a missing task ID.

## GitHub submission
Create a public repository on your GitHub account, then run:
```bash
git init
git add .
git commit -m "Build collaborative to-do REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/collaborative-todo-api.git
git push -u origin main
```
Replace `YOUR_USERNAME` with your GitHub username. Confirm the repository visibility is Public before submitting.

## Operational walkthrough recording (3–5 minutes)
Record your screen while you:
1. Show the project structure and `.env` variable names (hide credentials).
2. Start MongoDB and run `npm run dev`.
3. Create a task and show the `201` response.
4. Retrieve all tasks and filter completed tasks.
5. Retrieve one task by its returned ID.
6. Update the task and show the updated response.
7. Delete the task and show the success response.
8. Demonstrate one invalid request and its `400` response.
