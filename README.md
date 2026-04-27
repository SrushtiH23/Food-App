# CraveShift - Smart Food Choice App

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Recharts
- **Backend**: FastAPI, Python, SQLAlchemy, PostgreSQL

## Setup Instructions

### Backend Setup (Windows)
1. Open a terminal in the `backend` folder:
   ```cmd
   cd backend
   ```
2. Create and activate a virtual environment:
   ```cmd
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. Install dependencies:
   ```cmd
   pip install -r requirements.txt
   ```
4. Setup Database:
   - Ensure PostgreSQL is installed and running on your system.
   - Create a database named `craveshift`.
   - The `.env.example` has been created. Create a `.env` file from it and update the `DATABASE_URL` if needed.
5. Run the FastAPI server:
   ```cmd
   uvicorn main:app --reload
   ```
   The backend will be available at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

### Frontend Setup (Windows)
1. Open a new terminal in the `frontend` folder:
   ```cmd
   cd frontend
   ```
2. Install Node dependencies:
   ```cmd
   npm install
   ```
3. Run the Next.js development server:
   ```cmd
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser to view the application.
