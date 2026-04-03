import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
let genAI = null;

if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
  console.log('✅ Gemini API initialized');
} else {
  console.warn('⚠️  GEMINI_API_KEY not set — AI checking disabled, using regex fallback only');
}

app.post('/api/check-syntax', async (req, res) => {
  try {
    const { userCode, expectedPatterns } = req.body;

    if (!userCode || !expectedPatterns) {
      return res.status(400).json({ pass: false, feedback: 'Missing userCode or expectedPatterns' });
    }

    // Fast path: exact match
    const trimmed = userCode.trim();
    for (const pattern of expectedPatterns) {
      if (trimmed === pattern.trim()) {
        return res.json({ pass: true, feedback: 'Correct! Great job!' });
      }
    }

    // Normalize whitespace + quote style check
    const normalizeWs = (s) => s.replace(/\s+/g, ' ').trim();
    const normalizeQuotes = (s) => s.replace(/'/g, '"');

    for (const pattern of expectedPatterns) {
      if (normalizeWs(pattern) === normalizeWs(trimmed)) {
        return res.json({ pass: true, feedback: 'Correct!' });
      }
      if (normalizeQuotes(normalizeWs(pattern)) === normalizeQuotes(normalizeWs(trimmed))) {
        return res.json({ pass: true, feedback: 'Correct! (Quote style differs but code is valid)' });
      }
    }

    // AI path: use Gemini
    if (!genAI) {
      return res.json({ pass: false, feedback: 'Not quite right. Check your syntax and try again.' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a JavaScript syntax checker. The user must write code that matches any of the expected patterns semantically, but variable names can vary if not explicitly fixed. Ignore extra whitespace and quote style differences. Only reject for syntax errors or structural mismatches.

Expected patterns:
${expectedPatterns.map(p => `- ${p}`).join('\n')}

User code:
${trimmed}

Respond ONLY with valid JSON (no markdown): {"pass": boolean, "feedback": "short message (max 100 chars)"}`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 100,
      },
    });

    const responseText = result.response.text().trim();
    // Try to parse JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return res.json({
        pass: Boolean(parsed.pass),
        feedback: String(parsed.feedback || 'Check complete.'),
      });
    }

    return res.json({ pass: false, feedback: 'Could not verify. Try checking your syntax.' });
  } catch (error) {
    console.error('Error in check-syntax:', error.message);
    return res.status(500).json({ pass: false, feedback: 'Server error. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Dev API server running at http://localhost:${PORT}`);
});
