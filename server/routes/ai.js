import express from 'express';
import { getAIResponse } from '../services/claudeService.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message, history, scenarioId } = req.body;
    const response = await getAIResponse(message, history, scenarioId);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
