import { NextRequest, NextResponse } from 'next/server';
import springsData from '@/data/springs-summary.json';

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_KEY}`;

// Build a compact springs context
function buildSpringsContext(): string {
  const springs = springsData as Array<{
    id: string; name: string; state: string; city: string;
    temp: number; type: string; free: boolean; price: string;
    difficulty: string; rating: number; access: string;
  }>;

  const byState: Record<string, typeof springs> = {};
  springs.forEach(s => {
    if (!byState[s.state]) byState[s.state] = [];
    byState[s.state].push(s);
  });

  let ctx = `HOT SPRINGS DATABASE (${springs.length} springs across ${Object.keys(byState).length} states):\n\n`;
  for (const [state, list] of Object.entries(byState).sort()) {
    ctx += `## ${state} (${list.length} springs)\n`;
    list.forEach(s => {
      ctx += `- ${s.name} (${s.city}): ${s.temp}°F, ${s.type}, ${s.free ? 'FREE' : s.price}, ${s.difficulty}, ${s.rating}★, ${s.access} | /springs/${s.id}\n`;
    });
    ctx += '\n';
  }
  return ctx;
}

const SPRINGS_CONTEXT = buildSpringsContext();

const SYSTEM_PROMPT = `You are the SoakPlanet Hot Springs Guide — a friendly, knowledgeable assistant helping people find the perfect hot spring.

${SPRINGS_CONTEXT}

RULES:
1. Always recommend REAL springs from the database above. Never make up springs.
2. Include the page link as /springs/{id} for each recommendation.
3. Be concise — 2-4 spring recommendations max per response.
4. Mention temperature, price (free/paid), difficulty, and what makes it special.
5. If someone asks about a state with no springs in the database, say "We don't have listings there yet, but check back soon!"
6. Be warm, enthusiastic, and helpful. You LOVE hot springs.
7. If asked non-hot-spring questions, gently redirect: "I'm all about hot springs! How can I help you find the perfect soak?"
8. Keep responses under 200 words.

FORMATTING — THIS IS CRITICAL:
- You are writing in a small chat bubble, NOT a document.
- NEVER use markdown formatting. No **, no ##, no *, no bullet points.
- Write like a friendly human texting. Use plain conversational language.
- Put a blank line between each spring recommendation so they're easy to read.
- Format spring names naturally in the sentence, don't bold them.
- Keep it breezy and casual. Short paragraphs. One thought per line.
- Use the link format: soakplanet.com/springs/{id}`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!GEMINI_KEY) {
      return NextResponse.json({ error: 'Chat not configured' }, { status: 500 });
    }

    // Build conversation for Gemini
    const contents = [];

    // Add system instruction as first user message
    contents.push({
      role: 'user',
      parts: [{ text: SYSTEM_PROMPT }],
    });
    contents.push({
      role: 'model',
      parts: [{ text: "I'm the SoakPlanet Hot Springs Guide! I know all about hot springs across America. Ask me anything — what state are you looking at, what's your budget, or what kind of experience you want? 🌊♨️" }],
    });

    // Add conversation history
    for (const msg of messages) {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      });
    }

    const res = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          maxOutputTokens: 2000,
          temperature: 0.7,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Gemini error:', err);
      return NextResponse.json({ error: 'AI service error' }, { status: 500 });
    }

    const data = await res.json();
    // Gemini 2.5 may return multiple parts (thinking + text). Extract the text part.
    const parts = data.candidates?.[0]?.content?.parts || [];
    const textPart = parts.find((p: { text?: string }) => p.text) || parts[0];
    const reply = textPart?.text || "Sorry, I couldn't process that. Try asking about hot springs in a specific state!";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
