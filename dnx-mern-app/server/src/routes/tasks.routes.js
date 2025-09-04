import { Router } from 'express';
import Task from '../models/Task.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.get('/me', auth, async (req, res) => {
  const tasks = await Task.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post('/', auth, async (req, res) => {
  const task = await Task.create({ owner: req.userId, ...req.body });
  res.status(201).json(task);
});

router.patch('/:id', auth, async (req, res) => {
  const { id } = req.params;
  const updated = await Task.findOneAndUpdate({ _id: id, owner: req.userId }, req.body, { new: true });
  res.json(updated);
});

export default router;