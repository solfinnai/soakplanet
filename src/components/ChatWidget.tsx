'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hey! I'm the SoakPlanet Guide 🌊 Tell me what you're looking for — a state, budget, vibe — and I'll find your perfect hot spring!" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages.slice(1), { role: 'user', content: userMsg }],
        }),
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || data.error || 'Sorry, something went wrong.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: "Oops, couldn't connect. Try again!" }]);
    }
    setLoading(false);
  };

  // Convert /springs/slug links to clickable links
  function formatMessage(text: string) {
    let html = text
      // Strip markdown bold/italic
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      // Strip markdown headers
      .replace(/^#{1,3}\s+/gm, '')
      // Strip bullet points
      .replace(/^[\-\*]\s+/gm, '')
      // Convert soakplanet.com links
      .replace(/soakplanet\.com(\/springs\/[a-z0-9-]+)/g, (_, path) => {
        return `<a href="${path}" style="color:#1a6b5a;text-decoration:underline;font-weight:600;">View on SoakPlanet →</a>`;
      })
      // Convert bare /springs/ links
      .replace(/(?<!=")\/springs\/([a-z0-9-]+)/g, (match) => {
        return `<a href="${match}" style="color:#1a6b5a;text-decoration:underline;font-weight:600;">View on SoakPlanet →</a>`;
      })
      // Convert line breaks
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
    return html;
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
          width: 60, height: 60, borderRadius: '50%',
          background: 'linear-gradient(135deg, #1a6b5a, #2d8b6e)',
          color: '#fff', border: 'none', cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(26,107,90,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, transition: 'transform 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        aria-label="Chat with SoakPlanet Guide"
      >
        ♨️
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      width: 380, maxWidth: 'calc(100vw - 32px)',
      height: 520, maxHeight: 'calc(100vh - 48px)',
      borderRadius: 16, overflow: 'hidden',
      boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
      display: 'flex', flexDirection: 'column',
      background: '#fff',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a6b5a, #2d8b6e)',
        padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 24 }}>♨️</span>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>SoakPlanet Guide</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>Find your perfect hot spring</div>
          </div>
        </div>
        <button
          onClick={() => setOpen(false)}
          style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff',
            width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: 16,
        display: 'flex', flexDirection: 'column', gap: 12,
        background: '#faf7f2',
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
          }}>
            <div
              style={{
                maxWidth: '80%',
                padding: '10px 14px',
                borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                background: msg.role === 'user' ? '#1a6b5a' : '#fff',
                color: msg.role === 'user' ? '#fff' : '#333',
                fontSize: 13,
                lineHeight: 1.5,
                boxShadow: msg.role === 'user' ? 'none' : '0 1px 3px rgba(0,0,0,0.08)',
              }}
              dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
            />
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              padding: '10px 14px', borderRadius: '14px 14px 14px 4px',
              background: '#fff', color: '#999', fontSize: 13,
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}>
              Searching hot springs... ♨️
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions */}
      {messages.length <= 1 && (
        <div style={{ padding: '8px 16px', display: 'flex', gap: 6, flexWrap: 'wrap', background: '#faf7f2', borderTop: '1px solid #eee' }}>
          {['Free springs in Colorado', 'Best hot springs for beginners', 'Springs near California coast'].map(q => (
            <button
              key={q}
              onClick={() => { setInput(q); }}
              style={{
                padding: '6px 12px', borderRadius: 20, border: '1px solid #1a6b5a',
                background: 'transparent', color: '#1a6b5a', fontSize: 11,
                cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: 12, borderTop: '1px solid #eee', background: '#fff',
        display: 'flex', gap: 8,
      }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about hot springs..."
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 24,
            border: '1px solid #ddd', fontSize: 13, outline: 'none',
            background: '#faf7f2',
          }}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: input.trim() ? '#1a6b5a' : '#ccc',
            border: 'none', color: '#fff', cursor: input.trim() ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
