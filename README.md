# Task Management Dashboard

A full-stack asynchronous Task Management Dashboard capable of handling complex tasks with nested sub-tasks.

## Tech Stack & OSS Components

### Backend
- **FastAPI**: Modern, fast (high-performance) web framework for building APIs with Python 3.6+ based on standard Python type hints.
- **Motor**: Asynchronous Python driver for MongoDB.
- **Uvicorn**: Lightning-fast ASGI server implementation.
- **Pydantic**: Data validation and settings management using python type annotations.

### Frontend
- **React**: A JavaScript library for building user interfaces.
- **Redux Toolkit**: The official, opinionated, batteries-included toolset for efficient Redux development.
- **Vite**: Next Generation Frontend Tooling.
- **Tailwind CSS**: A utility-first CSS framework.
- **Lucide React**: Beautiful & consistent icons.
- **Axios**: Promise based HTTP client for the browser and node.js.

### License
This project is licensed under the [BSD 3-Clause License](LICENSE).

## Setup & Running

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB running locally on port 27017 (or configured via `.env`).

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   Server will start at `http://localhost:8000`.

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   App will start at `http://localhost:5173`.

## Features
- Create Root Tasks.
- Add infinite levels of nested Subtasks.
- Toggle task completion status.
- Edit task titles.
- Delete tasks (and potentially subtasks).
- Real-time updates (re-fetching on mutation).
