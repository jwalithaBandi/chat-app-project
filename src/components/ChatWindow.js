import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { fetchSessionHistory, postChat, postFeedback } from '../api';
import TableResponse from './TableResponse';

export default function ChatWindow() {
  const { id } = useParams();
  const [history, setHistory] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef();

  useEffect(() => {
    if (id) loadHistory(id);
  }, [id]);

  async function loadHistory(sessionId) {
    const h = await fetchSessionHistory(sessionId);
    setHistory(h);
  }

  async function onAsk(e) {
    e?.preventDefault();
    if (!id) { alert('Start a chat first'); return; }
    if (!question.trim()) return;
    setLoading(true);
    const ans = await postChat(id, question);
    setHistory(prev => [...prev, ans]);
    setQuestion('');
    setLoading(false);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  async function onFeedback(answerId, type) {
    const r = await postFeedback(id, answerId, type);
    setHistory(prev => prev.map(it => it.id === answerId ? { ...it, feedback: r.feedback } : it));
  }

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between mb-4">
        <div><h1 className="text-xl font-bold">{id ? `Session: ${id}` : 'Welcome'}</h1></div>
      </header>

      <section className="flex-1 overflow-auto p-2 space-y-4">
        {history.length === 0 && (
          <div className="p-6 bg-white dark:bg-gray-800 rounded shadow text-center">Start by asking a question in the box below.</div>
        )}

        {history.map(h => (
          <div key={h.id} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
            <div className="mb-2 text-sm text-gray-500 dark:text-gray-400">Q: {h.question}</div>
            <div className="mb-2">{h.answerText}</div>
            <TableResponse table={h.table} />
            <div className="mt-2 flex items-center gap-3">
              <button onClick={() => onFeedback(h.id, 'like')}>👍 {h.feedback?.like || 0}</button>
              <button onClick={() => onFeedback(h.id, 'dislike')}>👎 {h.feedback?.dislike || 0}</button>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </section>

      <form onSubmit={onAsk} className="mt-4">
        <div className="flex gap-2">
          <input value={question} onChange={(e) => setQuestion(e.target.value)} className="flex-1 p-3 rounded border dark:border-gray-700 bg-white dark:bg-gray-800" placeholder="Ask a question... (tabular answers will return)" />
          <button disabled={loading} type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">{loading ? 'Thinking...' : 'Send'}</button>
        </div>
      </form>
    </div>
  );
}