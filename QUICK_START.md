# Team Task Manager - Quick Start Guide

## Local Development with Docker (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Git

### Setup

1. **Clone or extract the project**
   ```bash
   cd team-task-manager
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000
   - MongoDB: mongodb://localhost:27017

4. **Create initial admin user** (optional)
   - Register a user through the UI
   - Update the user role in MongoDB to "Admin"

5. **Stop services**
   ```bash
   docker-compose down
   ```

---

## Local Development without Docker

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with MongoDB connection string
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## Production Deployment on Railway

### Step 1: Prepare Repository

Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Deploy Backend

1. Go to railway.app
2. Create new project
3. Select "Deploy from GitHub"
4. Choose backend folder
5. Add environment variables:
   - `PORT`: 5000
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Generate a strong secret
   - `NODE_ENV`: production
   - `FRONTEND_URL`: Your frontend URL
6. Deploy

### Step 3: Deploy Frontend

1. Create new service in Railway
2. Select frontend folder
3. Add environment variables:
   - `VITE_API_URL`: Your backend Railway URL + /api
4. Deploy

### Step 4: Set Up MongoDB

1. Create cluster on MongoDB Atlas
2. Create database user
3. Whitelist Railway IPs
4. Use connection string in backend

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/db
JWT_SECRET=your_secure_secret_key_32_chars_minimum
NODE_ENV=production
FRONTEND_URL=https://your-frontend.com
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend.com/api
```

---

## Default Test User

After setup, register a test user:
- Email: test@example.com
- Password: password123

---

## API Documentation

Base URL: `http://localhost:5000/api`

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user

### Projects
- `POST /projects` - Create project
- `GET /projects` - List projects
- `DELETE /projects/:id` - Delete project

### Tasks
- `POST /tasks` - Create task
- `GET /tasks` - List user tasks
- `PUT /tasks/:id` - Update task status
- `DELETE /tasks/:id` - Delete task

---

## Troubleshooting

**Can't connect to MongoDB:**
- Verify connection string
- Check IP whitelist in MongoDB Atlas
- Ensure database exists

**Frontend can't reach backend:**
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Ensure backend is running

**Docker issues:**
```bash
# Clean up
docker-compose down -v
docker-compose up -d --build
```

---

## Features Implemented

✅ User authentication with JWT
✅ Role-based access control (Admin/Member)
✅ Project management
✅ Task management with status tracking
✅ Deadline tracking and overdue detection
✅ Dashboard with statistics
✅ Dark mode UI
✅ Responsive design
✅ Error handling
✅ Production-ready code

---

Need help? Check README.md for detailed documentation!
