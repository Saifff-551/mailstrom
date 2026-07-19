import { Router, Request, Response } from 'express';
import { getStats, addSignature, incrementStat, Signature } from './db';

const router = Router();

// GET /api/stats
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/stats/increment
router.post('/stats/increment', async (req: Request, res: Response) => {
  try {
    const { key } = req.body;
    if (!key || !['emails_prepared', 'campaign_shares', 'daily_visitors', 'countries_reached'].includes(key)) {
      return res.status(400).json({ error: 'Invalid or missing stat key' });
    }
    const newValue = await incrementStat(key);
    res.json({ key, value: newValue });
  } catch (error) {
    console.error('Error incrementing stat:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/petition
router.post('/petition', async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, email, state, college, reason, confirmed } = req.body;
    
    if (!first_name || !last_name || !email || !state || !confirmed) {
      return res.status(400).json({ error: 'Missing required petition fields' });
    }
    
    const signature: Signature = {
      first_name,
      last_name,
      email,
      state,
      college,
      reason
    };
    
    const saved = await addSignature(signature);
    res.status(201).json(saved);
  } catch (error: any) {
    console.error('Error adding signature:', error);
    if (error.code === '23505') { // Supabase unique constraint
      return res.status(400).json({ error: 'This email has already signed the petition.' });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
