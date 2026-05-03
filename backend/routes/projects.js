import express from 'express';
import {
  createProject,
  getAllProjects,
  getProjectById,
  addMemberToProject,
  deleteProject,
} from '../controllers/projectController.js';
import protect from '../middleware/auth.js';
import authorize from '../middleware/role.js';

const router = express.Router();

router.post('/', protect, authorize('Admin'), createProject);
router.get('/', protect, getAllProjects);
router.get('/:id', protect, getProjectById);
router.post('/:id/add-member', protect, authorize('Admin'), addMemberToProject);
router.delete('/:id', protect, authorize('Admin'), deleteProject);

export default router;
