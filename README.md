# Collaborative To-Do List API

A REST API for managing tasks using Node.js, Express.js, and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose

## Features
- Create a new task
- View all tasks
- View a single task
- Update a task
- Delete a task
- Filter completed tasks

## Installation

1. Clone or download this repository.
2. Install the required packages:

```bash
npm install
```

3. Create a `.env` file and add your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

4. Start the server:

```bash
npm run dev
```

The API will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | View all tasks |
| GET | `/api/tasks/:id` | View one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

The API can be tested using Postman.

## Author

Muhammad Miya