import express from 'express';
import {
  createTask,
  getAllTasks,
  getProjectTasks,
  updateTaskStatus,
  deleteTask,
} from '../controllers/taskController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createTask);
router.get('/', protect, getAllTasks);
router.get('/project/:projectId', protect, getProjectTasks);
router.put('/:id', protect, updateTaskStatus);
router.delete('/:id', protect, deleteTask);

export default router;
