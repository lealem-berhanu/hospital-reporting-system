import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mastersRoutes from './routes/masters';
import ipdRoutes from './routes/ipd';
import exportRoutes from './routes/export';

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

app.use('/api/masters', mastersRoutes);
app.use('/api/ipd', ipdRoutes);
app.use('/api/export', exportRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

export default app;
