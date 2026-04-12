import express from 'express';
import { scoreConversation } from '../services/claudeService.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { transcript, scenarioId, checklist } = req.body;
    const scores = await scoreConversation(transcript, scenarioId, checklist);
    res.json({ scores });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
