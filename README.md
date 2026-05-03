# Team Task Manager

A complete production-ready full-stack web application for managing team tasks and projects. Built with React, Node.js, Express, and MongoDB.

## Features

### Authentication & Authorization
- User registration and login with JWT authentication
- Role-based access control (Admin/Member)
- Secure password hashing with bcrypt

### Project Management
- Create and manage projects (Admin only)
- Add team members to projects
- View all assigned projects
- Delete projects

### Task Management
- Create tasks within projects
- Assign tasks to team members
- Update task status (Pending, In Progress, Completed)
- Set task deadlines
- Delete tasks

### Dashboard
- View all assigned tasks
- Filter tasks by status
- Identify overdue tasks
- Task statistics (pending, in progress, completed)

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **CORS**: Enabled for cross-origin requests

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6

### Deployment
- Railway (Cloud Platform)
- MongoDB Atlas (Cloud Database)

## Project Structure

```
team-task-manager/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Project.js            # Project schema
│   │   └── Task.js               # Task schema
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── role.js               # Role-based authorization
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── projectController.js  # Project logic
│   │   └── taskController.js     # Task logic
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   ├── projects.js           # Project routes
│   │   └── tasks.js              # Task routes
│   ├── server.js                 # Express app entry
│   ├── package.json              # Dependencies
│   └── .env.example              # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation bar
│   │   │   ├── TaskCard.jsx      # Task card component
│   │   │   └── ProjectCard.jsx   # Project card component
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   ├── Dashboard.jsx     # Dashboard page
│   │   │   └── Projects.jsx      # Projects page
│   │   ├── services/
│   │   │   └── api.js            # API client and endpoints
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication context
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global styles
│   ├── index.html                # HTML template
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── package.json              # Dependencies
│   └── .env.example              # Environment variables
│
└── README.md                     # This file
```

## Installation & Setup

### Prerequisites
- Node.js v14+ and npm
- MongoDB account (MongoDB Atlas recommended)
- Git

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` with your values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Projects
- `POST /api/projects` - Create project (Admin only)
- `GET /api/projects` - Get all user's projects (Protected)
- `GET /api/projects/:id` - Get project by ID (Protected)
- `POST /api/projects/:id/add-member` - Add member to project (Admin only)
- `DELETE /api/projects/:id` - Delete project (Admin only)

### Tasks
- `POST /api/tasks` - Create task (Protected)
- `GET /api/tasks` - Get all user's tasks (Protected)
- `GET /api/tasks/project/:projectId` - Get project tasks (Protected)
- `PUT /api/tasks/:id` - Update task status (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

## Request/Response Examples

### Register
**Request:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "65d4c3b8e5f4a2c1b9d8e7f6",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Member"
  }
}
```

### Create Task
**Request:**
```json
POST /api/tasks
Headers: Authorization: Bearer {token}
{
  "title": "Fix bug in login",
  "description": "Fix authentication issue",
  "deadline": "2024-05-15",
  "assignedTo": "65d4c3b8e5f4a2c1b9d8e7f7",
  "projectId": "65d4c3b8e5f4a2c1b9d8e7f8"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f9",
    "title": "Fix bug in login",
    "description": "Fix authentication issue",
    "status": "Pending",
    "deadline": "2024-05-15T00:00:00Z",
    "assignedTo": {...},
    "project": {...},
    "createdBy": {...},
    "createdAt": "2024-05-10T10:30:00Z"
  }
}
```

## Testing

### Sample Test Credentials
After registration:
- Admin User: Set manually in database with role: "Admin"
- Regular User: Register through UI with role: "Member"

### Test Flow
1. Register a new user
2. Create a project (as Admin)
3. Add team members to project
4. Create tasks within project
5. Update task status
6. View dashboard

## Deployment to Railway

### Prerequisites
- Railway account (https://railway.app)
- MongoDB Atlas cluster
- GitHub repository (optional, recommended)

### Deployment Steps

#### 1. Prepare Backend for Deployment

**Update `.env` for production:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager
JWT_SECRET=your_very_secure_jwt_secret_key_here
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

#### 2. Deploy Backend to Railway

1. Push your code to GitHub (recommended)
2. Log in to Railway
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository and backend folder
5. Add environment variables in Railway dashboard
6. Click "Deploy"

#### 3. Deploy Frontend to Railway

1. Update `vite.config.js` for production:
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     build: {
       outDir: 'dist',
       sourcemap: false,
     },
   })
   ```

2. Add `Dockerfile` to frontend root:
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "run", "preview"]
   ```

3. In Railway:
   - Create new service
   - Connect your frontend repository
   - Add environment variable: `VITE_API_URL=https://your-backend-domain.com/api`
   - Deploy

#### 4. Configure CORS
Update backend `.env` with frontend URL:
```env
FRONTEND_URL=https://your-frontend-railway-domain.com
```

#### 5. Database Connection
Use MongoDB Atlas:
1. Create cluster at https://www.mongodb.com/cloud/atlas
2. Create database user
3. Get connection string
4. Add to Railway environment variables

## Security Best Practices

1. **JWT Secret**: Use a strong, random string (min 32 characters)
2. **Environment Variables**: Never commit `.env` to git
3. **Password Hashing**: Passwords are hashed using bcryptjs with 10 salt rounds
4. **CORS**: Configure allowed origins
5. **MongoDB**: Use strong credentials and IP whitelist
6. **HTTPS**: Always use HTTPS in production

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Verify connection string in `.env`
- Check MongoDB Atlas IP whitelist
- Ensure database exists

**Port Already in Use**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Frontend Issues

**API Connection Error**
- Verify backend is running
- Check `VITE_API_URL` in `.env`
- Verify CORS settings

**Build Error**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run build
```

## Performance Optimization

- Frontend assets are minified with Vite
- Database queries are optimized with indexing
- JWT tokens reduce database queries on protected routes
- Lazy loading for components can be added

## Future Enhancements

- [ ] Real-time notifications with Socket.io
- [ ] Task comments and activity log
- [ ] File attachments
- [ ] Email notifications
- [ ] Task templates
- [ ] Team permissions settings
- [ ] Analytics and reporting
- [ ] Mobile app

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check existing documentation
2. Review API responses for error messages
3. Check browser console for frontend errors
4. Review server logs for backend errors

---

**Happy Task Managing! 🚀**
