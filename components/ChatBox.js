import { useEffect, useState } from 'react';

export default function ChatBox({ matchId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    setMessages([{ from: 'them', text: 'Hey there!'}]);
  }, [matchId]);

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'me', text }]);
    setText('');
  };

  return (
    <div className="card p-4 max-w-xl mx-auto w-full">
      <div className="h-64 overflow-y-auto space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={m.from === 'me' ? 'text-right' : 'text-left'}>
            <span className={`inline-block px-3 py-2 rounded-2xl ${m.from === 'me' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>{m.text}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 border rounded-lg px-3 py-2 bg-white dark:bg-gray-800" value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message" />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
