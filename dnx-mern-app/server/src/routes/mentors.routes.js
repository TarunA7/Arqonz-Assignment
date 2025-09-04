import { Router } from 'express';
import Mentor from '../models/Mentor.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const { q = '', category = '', sort = 'popular', limit = 24 } = req.query;
  const filter = {};
  if (q) filter.$or = [
    { bio: { $regex: q, $options: 'i' } },
    { categories: { $regex: q, $options: 'i' } }
  ];
  if (category) filter.categories = { $in: [category] };
  const sortMap = { popular: { followers: -1 }, rating: { rating: -1 }, recent: { createdAt: -1 } };
  const mentors = await Mentor.find(filter)
    .populate('user', 'name avatarUrl')
    .sort(sortMap[sort] || sortMap.popular)
    .limit(Number(limit));
  res.json(mentors);
});

router.post('/:id/follow', auth, async (req, res) => {
  const { id } = req.params;
  await Mentor.updateOne({ _id: id }, { $addToSet: { followers: req.userId } });
  res.json({ ok: true });
});

router.delete('/:id/follow', auth, async (req, res) => {
  const { id } = req.params;
  await Mentor.updateOne({ _id: id }, { $pull: { followers: req.userId } });
  res.json({ ok: true });
});

export default router;