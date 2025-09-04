import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './utils/db.js';
import authRoutes from './routes/auth.routes.js';
import mentorsRoutes from './routes/mentors.routes.js';
import tasksRoutes from './routes/tasks.routes.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/mentors', mentorsRoutes);
app.use('/api/tasks', tasksRoutes);

const PORT = process.env.PORT || 4000;
connectDB().then(() => app.listen(PORT, () => console.log(`🚀 API on :${PORT}`)));