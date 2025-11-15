import React, { useEffect, useState } from 'react';
import { fetchSessions, newChat } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ collapsed, setCollapsed, theme, setTheme }) {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { loadSessions(); }, []);

  async function loadSessions() {
    try {
      const s = await fetchSessions();
      setSessions(s);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleNewChat() {
    const sess = await newChat();
    setSessions(prev => [sess, ...prev]);
    navigate(`/chat/${sess.id}`);
  }

  return (
    <aside className={`border-r dark:border-gray-700 bg-white dark:bg-gray-800 ${collapsed ? 'w-16' : 'w-72'} transition-all`}>
      <div className="p-3 flex items-center justify-between">
        {!collapsed && <h2 className="text-lg font-semibold">Chats</h2>}
        <button onClick={() => setCollapsed(!collapsed)}>{collapsed ? '→' : '←'}</button>
      </div>

      <div className="p-3">
        <button onClick={handleNewChat} className="w-full py-2 rounded bg-indigo-600 text-white">New Chat</button>
      </div>

      <div className="p-3">
        <div className="mb-2 font-medium">Sessions</div>
        <div className="flex flex-col gap-2">
          {sessions.map(s => (
            <button key={s.id} onClick={() => navigate(`/chat/${s.id}`)} className="text-left p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              {s.title || s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-3 border-t dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">Demo User</div>
            {!collapsed && <div className="text-sm text-gray-500 dark:text-gray-400">demo@example.com</div>}
          </div>

          {!collapsed && (
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={theme === 'dark'} onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')} />
              <span className="text-sm">Dark</span>
            </label>
          )}
        </div>
      </div>
    </aside>
  );
}