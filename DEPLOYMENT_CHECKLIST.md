# Deployment Checklist for Railway

Complete this checklist before deploying to Railway.

## Pre-Deployment Checklist

### Backend
- [ ] Update `server.js` with CORS configuration
- [ ] Ensure all environment variables are documented
- [ ] Test with `.env` using production-like values
- [ ] Verify MongoDB connection string format
- [ ] Update `FRONTEND_URL` in `.env`
- [ ] Ensure JWT_SECRET is strong (min 32 chars)
- [ ] Test all API endpoints locally
- [ ] Remove any console.logs or debugging code
- [ ] Verify error handling in all controllers
- [ ] Check password hashing is working
- [ ] Test middleware (auth, role-based)

### Frontend
- [ ] Build succeeds: `npm run build`
- [ ] Update `VITE_API_URL` for production
- [ ] Test localStorage token handling
- [ ] Verify all pages load correctly
- [ ] Test authentication flow
- [ ] Check responsive design
- [ ] Verify API calls use correct endpoints
- [ ] Test error handling and user feedback
- [ ] No console errors in production build
- [ ] Check for any hardcoded localhost URLs

### Database
- [ ] Create MongoDB Atlas cluster
- [ ] Create database user with strong password
- [ ] Set appropriate IP whitelist (or enable Railway IPs)
- [ ] Create database indices for better performance
- [ ] Backup strategy in place
- [ ] Connection string copied

### Repository
- [ ] All code committed to GitHub
- [ ] `.env` files NOT committed (check .gitignore)
- [ ] No secrets in code
- [ ] README.md is up to date
- [ ] Folder structure matches deployment expectations

## Railway Deployment Steps

### Step 1: GitHub Setup
- [ ] Repository is public or accessible to Railway
- [ ] Code is pushed to main branch
- [ ] .gitignore includes .env files

### Step 2: Backend Service
- [ ] Create new project in Railway
- [ ] Connect GitHub repository
- [ ] Select backend folder
- [ ] Auto-deploy from main branch enabled
- [ ] Add environment variables in Railway dashboard:
  ```
  PORT=5000
  MONGODB_URI=<from MongoDB Atlas>
  JWT_SECRET=<strong random string>
  NODE_ENV=production
  FRONTEND_URL=<your frontend Railway domain>
  ```
- [ ] Wait for successful build and deployment
- [ ] Test API endpoints: GET http://your-backend-domain/
- [ ] Copy backend domain URL

### Step 3: MongoDB Atlas
- [ ] Create cluster if not already done
- [ ] Whitelist Railway backend IP (or use 0.0.0.0/0 carefully)
- [ ] Create database: `team-task-manager`
- [ ] Verify connection string format

### Step 4: Frontend Service
- [ ] Create new project/service in Railway
- [ ] Connect GitHub repository
- [ ] Select frontend folder
- [ ] Add environment variables:
  ```
  VITE_API_URL=<your backend domain>/api
  ```
- [ ] Wait for successful build and deployment
- [ ] Copy frontend domain URL

### Step 5: Verification
- [ ] Access frontend URL in browser
- [ ] Test login page loads
- [ ] Test registration flow
- [ ] Create test user
- [ ] Create test project (if Admin)
- [ ] Verify all pages load correctly
- [ ] Test API calls work end-to-end
- [ ] Check browser console for errors
- [ ] Verify dashboard loads with data

## Post-Deployment Tasks

### Monitoring
- [ ] Set up error notifications
- [ ] Monitor MongoDB connection pool
- [ ] Check daily logs for issues
- [ ] Monitor response times

### Maintenance
- [ ] Set up regular MongoDB backups
- [ ] Document deployment process
- [ ] Create rollback plan
- [ ] Keep dependencies updated

### Security
- [ ] Enable HTTPS (Railway handles this)
- [ ] Review security headers
- [ ] Audit user permissions
- [ ] Test role-based access
- [ ] Verify JWT expiration working
- [ ] Check CORS whitelist

### Performance
- [ ] Monitor API response times
- [ ] Check database query performance
- [ ] Monitor server resource usage
- [ ] Consider caching strategies

## Troubleshooting Guide

### Backend won't start
- Check logs in Railway dashboard
- Verify MONGODB_URI is correct
- Ensure all required env vars are set
- Check for syntax errors in code

### Frontend won't connect to backend
- Verify VITE_API_URL is correct
- Check CORS settings in backend
- Ensure backend is running and accessible
- Check browser console for API errors

### Database connection fails
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure database user has correct permissions
- Test connection locally first

### Build fails
- Check Node version compatibility
- Verify all dependencies installed
- Check for missing environment variables
- Review build logs for specific errors

## Database Indices for Performance

Run these in MongoDB to improve query performance:

```javascript
// Collections: users
db.users.createIndex({ email: 1 })

// Collections: projects
db.projects.createIndex({ createdBy: 1 })
db.projects.createIndex({ members: 1 })

// Collections: tasks
db.tasks.createIndex({ assignedTo: 1 })
db.tasks.createIndex({ project: 1 })
db.tasks.createIndex({ createdBy: 1 })
db.tasks.createIndex({ deadline: 1 })
```

## Rollback Plan

If deployment fails:

1. Check Railway logs for errors
2. Review recent code changes
3. Verify environment variables
4. Redeploy previous working version
5. If database issue, restore from backup

---

**Happy Deploying! 🚀**
