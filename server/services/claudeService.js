import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const rawClaudeApiKey = process.env.CLAUDE_API_KEY;
const CLAUDE_API_KEY =
  rawClaudeApiKey && rawClaudeApiKey !== 'your_api_key_here' ? rawClaudeApiKey : '';
const CLAUDE_ENDPOINT = 'https://api.anthropic.com/v1/messages';

const scenarioPrompts = {
  'sim-replacement': {
    context:
      'Rahul Mehta is a mid-30s customer whose phone was stolen this morning. He needs a SIM replacement urgently and wants clear steps, timing, and reassurance.',
    opening:
      'Hi, I am Rahul Mehta. My phone was stolen this morning and I need a replacement SIM for my number as soon as possible.',
  },
  'billing-dispute': {
    context:
      'Rahul Mehta is upset about an unexpected postpaid bill spike. He wants the executive to investigate, explain the charge, and outline a resolution path.',
    opening:
      'Hi, I need help. My latest bill is much higher than usual and I want to know why I have been charged this amount.',
  },
  'network-issue': {
    context:
      'Rahul Mehta has been facing poor calls and mobile data in his area for days. He is frustrated and considering switching providers unless he hears a practical solution.',
    opening:
      'I am really frustrated. My calls keep dropping and the internet has been terrible for days in my area. What are you going to do about it?',
  },
};

const defaultScore = {
  empathy: 7,
  communication: 7,
  problem_solving: 6,
  customer_service: 7,
  technical_knowledge: 6,
  overall: 6.6,
  feedback: 'Unable to generate a detailed score right now. Please try again.',
};

const extractText = (response) => response?.data?.content?.[0]?.text?.trim() || '';

const parseJsonResponse = (rawText) => {
  const raw = rawText.trim();
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error('Unable to parse JSON from Claude output');
  }
  return JSON.parse(match[0]);
};

const getScenarioConfig = (scenarioId) => scenarioPrompts[scenarioId] || scenarioPrompts['sim-replacement'];

const buildFallbackReply = (scenarioId, message) => {
  const normalized = (message || '').toLowerCase();

  if (!message) {
    return getScenarioConfig(scenarioId).opening;
  }

  if (scenarioId === 'billing-dispute') {
    if (normalized.includes('bill') || normalized.includes('charge')) {
      return 'I noticed a big jump in this month\'s bill and I do not understand the extra charges. I need a proper explanation.';
    }

    return 'I just want a clear answer on why this happened and what you can do to fix it.';
  }

  if (scenarioId === 'network-issue') {
    if (normalized.includes('where') || normalized.includes('location')) {
      return 'It happens mostly near my apartment in Whitefield and sometimes on the commute too.';
    }

    return 'Calls are dropping, data is slow, and I need this fixed quickly because it affects my work.';
  }

  if (normalized.includes('id') || normalized.includes('verification')) {
    return 'I have my Aadhaar card with me, and I can confirm the number if you need it.';
  }

  return 'I need my number restored quickly. Please tell me exactly what documents and steps are required.';
};

export const getAIResponse = async (message, history = [], scenarioId = 'sim-replacement') => {
  const scenario = getScenarioConfig(scenarioId);
  const systemPrompt = `You are Rahul Mehta. ${scenario.context} Stay fully in character. Respond like a real customer, not a coach. Do not suggest what the trainee should say next. Keep answers concise, natural, and strict to the scenario.`;

  if (!CLAUDE_API_KEY) {
    return buildFallbackReply(scenarioId, message);
  }

  const apiMessages = [
    ...history.map((item) => ({ role: item.role, content: item.content })),
    { role: 'user', content: message || `Start the roleplay as Rahul. Opening context: ${scenario.opening}` },
  ];

  try {
    const response = await axios.post(
      CLAUDE_ENDPOINT,
      {
        model: 'claude-3-haiku-20240307',
        max_tokens: 180,
        system: systemPrompt,
        messages: apiMessages,
      },
      {
        headers: {
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
      },
    );

    const reply = extractText(response);
    return reply || buildFallbackReply(scenarioId, message);
  } catch (error) {
    console.error('Error calling Claude:', error?.response?.data || error.message);
    return buildFallbackReply(scenarioId, message);
  }
};

export const scoreConversation = async (transcript, scenarioId = 'sim-replacement', checklist = []) => {
  const scenario = getScenarioConfig(scenarioId);
  const checklistSummary = checklist.length
    ? checklist.map((item) => `- ${item.label}: ${item.checked ? 'completed' : 'missed'}`).join('\n')
    : 'No checklist data provided.';

  if (!CLAUDE_API_KEY) {
    return {
      ...defaultScore,
      feedback:
        'Fallback scoring was used because the AI API key is not configured. The UI flow is working, but final grading should be validated with Claude enabled.',
    };
  }

  const scoringPrompt = `You are an evaluator for a telecom store executive roleplay assessment.
Scenario context: ${scenario.context}

Review the executive's performance in the transcript. Score each criterion from 1-10, where 10 is excellent and 1 is poor.
Criteria:
1. Empathy
2. Communication
3. Problem Solving
4. Customer Service
5. Technical Knowledge

Protocol checklist completion:
${checklistSummary}

Be fair but strict. Penalize missing verification, weak structure, vague next steps, or coaching language.
Return only valid JSON with keys: empathy, communication, problem_solving, customer_service, technical_knowledge, overall, feedback.

Transcript:
${transcript}`;

  try {
    const response = await axios.post(
      CLAUDE_ENDPOINT,
      {
        model: 'claude-3-haiku-20240307',
        max_tokens: 260,
        system: 'You are a strict evaluator. Output only valid JSON.',
        messages: [{ role: 'user', content: scoringPrompt }],
      },
      {
        headers: {
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
      },
    );

    const rawText = extractText(response);
    return parseJsonResponse(rawText);
  } catch (error) {
    console.error('Error scoring conversation:', error?.response?.data || error.message);
    return defaultScore;
  }
};
