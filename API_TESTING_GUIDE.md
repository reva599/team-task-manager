# API Testing Guide

Complete guide to testing all Team Task Manager API endpoints.

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-backend-domain.com/api`

---

## 🔐 Authentication Endpoints

### 1. Register User
**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65d4c3b8e5f4a2c1b9d8e7f6",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Member"
  }
}
```

**Error Response** (400):
```json
{
  "success": false,
  "message": "User already exists"
}
```

---

### 2. Login User
**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65d4c3b8e5f4a2c1b9d8e7f6",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Member"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User
**Endpoint**: `GET /auth/me`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "user": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f6",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Member",
    "createdAt": "2024-05-10T10:30:00Z",
    "updatedAt": "2024-05-10T10:30:00Z"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

## 📁 Project Endpoints

### 1. Create Project
**Endpoint**: `POST /projects`

**Headers**:
```
Authorization: Bearer {token}
```

**Request Body**:
```json
{
  "name": "Website Redesign",
  "description": "Complete redesign of company website"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "Project created successfully",
  "project": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f7",
    "name": "Website Redesign",
    "description": "Complete redesign of company website",
    "createdBy": {
      "_id": "65d4c3b8e5f4a2c1b9d8e7f6",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "members": [
      {
        "_id": "65d4c3b8e5f4a2c1b9d8e7f6",
        "name": "John Doe",
        "email": "john@example.com"
      }
    ],
    "createdAt": "2024-05-10T10:30:00Z",
    "updatedAt": "2024-05-10T10:30:00Z"
  }
}
```

**Note**: Only Admin users can create projects.

---

### 2. Get All Projects
**Endpoint**: `GET /projects`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "projects": [
    {
      "_id": "65d4c3b8e5f4a2c1b9d8e7f7",
      "name": "Website Redesign",
      "description": "Complete redesign of company website",
      "createdBy": {...},
      "members": [...],
      "createdAt": "2024-05-10T10:30:00Z",
      "updatedAt": "2024-05-10T10:30:00Z"
    }
  ]
}
```

---

### 3. Get Project Details
**Endpoint**: `GET /projects/:id`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "project": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f7",
    "name": "Website Redesign",
    "description": "Complete redesign of company website",
    "createdBy": {...},
    "members": [...],
    "createdAt": "2024-05-10T10:30:00Z",
    "updatedAt": "2024-05-10T10:30:00Z"
  }
}
```

---

### 4. Add Member to Project
**Endpoint**: `POST /projects/:id/add-member`

**Headers**:
```
Authorization: Bearer {token}
```

**Request Body**:
```json
{
  "memberId": "65d4c3b8e5f4a2c1b9d8e7f8"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Member added successfully",
  "project": {...}
}
```

**Error Response** (403):
```json
{
  "success": false,
  "message": "Only project creator can add members"
}
```

---

### 5. Delete Project
**Endpoint**: `DELETE /projects/:id`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

**Error Response** (403):
```json
{
  "success": false,
  "message": "Only project creator can delete it"
}
```

---

## ✅ Task Endpoints

### 1. Create Task
**Endpoint**: `POST /tasks`

**Headers**:
```
Authorization: Bearer {token}
```

**Request Body**:
```json
{
  "title": "Design homepage layout",
  "description": "Create responsive homepage design",
  "deadline": "2024-05-20",
  "assignedTo": "65d4c3b8e5f4a2c1b9d8e7f8",
  "projectId": "65d4c3b8e5f4a2c1b9d8e7f7"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f9",
    "title": "Design homepage layout",
    "description": "Create responsive homepage design",
    "status": "Pending",
    "deadline": "2024-05-20T00:00:00Z",
    "assignedTo": {...},
    "project": {...},
    "createdBy": {...},
    "createdAt": "2024-05-10T10:30:00Z",
    "updatedAt": "2024-05-10T10:30:00Z"
  }
}
```

---

### 2. Get All User Tasks
**Endpoint**: `GET /tasks`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "tasks": [
    {
      "_id": "65d4c3b8e5f4a2c1b9d8e7f9",
      "title": "Design homepage layout",
      "description": "Create responsive homepage design",
      "status": "In Progress",
      "deadline": "2024-05-20T00:00:00Z",
      "assignedTo": {...},
      "project": {...},
      "createdBy": {...},
      "createdAt": "2024-05-10T10:30:00Z",
      "updatedAt": "2024-05-10T10:30:00Z"
    }
  ]
}
```

---

### 3. Get Project Tasks
**Endpoint**: `GET /tasks/project/:projectId`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "tasks": [...]
}
```

---

### 4. Update Task Status
**Endpoint**: `PUT /tasks/:id`

**Headers**:
```
Authorization: Bearer {token}
```

**Request Body**:
```json
{
  "status": "In Progress"
}
```

**Valid Status Values**:
- `Pending`
- `In Progress`
- `Completed`

**Success Response** (200):
```json
{
  "success": true,
  "message": "Task status updated successfully",
  "task": {
    "_id": "65d4c3b8e5f4a2c1b9d8e7f9",
    "title": "Design homepage layout",
    "status": "In Progress",
    ...
  }
}
```

---

### 5. Delete Task
**Endpoint**: `DELETE /tasks/:id`

**Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## 🧪 Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Current User (with token)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Website Redesign",
    "description": "Complete redesign of company website"
  }'
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Design homepage layout",
    "description": "Create responsive homepage design",
    "deadline": "2024-05-20",
    "assignedTo": "USER_ID_HERE",
    "projectId": "PROJECT_ID_HERE"
  }'
```

### Update Task Status
```bash
curl -X PUT http://localhost:5000/api/tasks/TASK_ID_HERE \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "status": "In Progress"
  }'
```

---

## 📮 Testing with Postman

### Import Collection
1. Create new Postman collection "Team Task Manager"
2. Create folders: Auth, Projects, Tasks
3. Add requests following the structure above
4. Set `{{baseUrl}}` variable: `http://localhost:5000/api`
5. Set `{{token}}` variable from login response

### Common Variables
```
{{baseUrl}} = http://localhost:5000/api
{{token}} = <JWT token from login>
{{projectId}} = <From create project response>
{{taskId}} = <From create task response>
{{userId}} = <User ID for assignment>
```

---

## ✅ Test Checklist

### Authentication Flow
- [ ] Register new user
- [ ] Login with credentials
- [ ] Get current user
- [ ] Invalid credentials return 401
- [ ] Missing token returns 401

### Project Management
- [ ] Create project (Admin)
- [ ] List all projects
- [ ] Get project details
- [ ] Add member to project
- [ ] Delete project
- [ ] Non-admin cannot create project

### Task Management
- [ ] Create task
- [ ] List all tasks
- [ ] List project tasks
- [ ] Update task status
- [ ] Delete task
- [ ] Invalid status rejected

### Error Handling
- [ ] Missing required fields
- [ ] Invalid email format
- [ ] Duplicate email registration
- [ ] Invalid project ID
- [ ] Invalid task ID
- [ ] Unauthorized access

---

## 🐛 Troubleshooting

### Token Not Working
- Verify token is copied correctly
- Check token expiration (7 days)
- Ensure Bearer prefix is included
- Verify JWT_SECRET matches

### Database Not Found
- Check MongoDB connection string
- Verify database exists
- Check credentials
- Verify IP whitelist

### CORS Error
- Check backend CORS configuration
- Verify frontend URL in FRONTEND_URL env
- Ensure backend is running

---

## 📊 Performance Metrics

Expected response times:
- Auth endpoints: < 100ms
- Project CRUD: < 150ms
- Task CRUD: < 150ms
- List operations: < 300ms (depending on data)

---

**Happy Testing! 🎉**
