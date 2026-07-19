import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Bot, User, Send, Plus, MessageSquare, CornerDownLeft } from 'lucide-react';

const Jarvis = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'model',
      text: `Hello there! I'm Jarvis, your AI academic assistant here on StudentHub.

It's great to connect with you. I can help you with a wide range of academic tasks, such as:

- Explaining complex concepts
- Summarizing lecture materials
- Creating study tools like flashcards
- Offering high-performance study tips

How can I assist you with your studies today? Just let me know what you're working on or what you'd like to learn!`
    }
  ]);
  const [input, setInput] = useState('');
  const [historyItems, setHistoryItems] = useState([
    'Explain Database Normalization',
    'Give me 3 tips to manage exams',
    'Summarize key study techniques'
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setLoading(true);

    // Save prompt to left history log if it's new
    if (!historyItems.includes(userMessage)) {
      setHistoryItems(prev => [userMessage, ...prev].slice(0, 8));
    }

    try {
      const chatHistory = messages.map(msg => ({
        sender: msg.sender === 'user' ? 'user' : 'model',
        text: msg.text
      }));

      const res = await axios.post('/api/jarvis/chat', {
        message: userMessage,
        history: chatHistory
      });

      setMessages(prev => [...prev, { sender: 'model', text: res.data.response }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { 
        sender: 'model', 
        text: '⚠️ Sorry, I encountered an error connecting to my core brain. Please check your internet connection or backend setup.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleHistoryClick = (itemText) => {
    setInput(itemText);
  };

  const startNewChat = () => {
    setMessages([
      {
        sender: 'model',
        text: `Hello there! I'm Jarvis, your AI academic assistant here on StudentHub.

It's great to connect with you. I can help you with a wide range of academic tasks, such as:

- Explaining complex concepts
- Summarizing lecture materials
- Creating study tools like flashcards
- Offering high-performance study tips

How can I assist you with your studies today? Just let me know what you're working on or what you'd like to learn!`
      }
    ]);
  };

  return (
    <div className="flex-1 flex bg-darkBg overflow-hidden h-screen max-h-screen">
      {/* Left Chat History Pane */}
      <aside className="w-80 bg-darkSidebar/30 border-r border-darkBorder flex flex-col justify-between hidden md:flex">
        <div className="p-4 space-y-4">
          <div className="flex items-center space-x-2.5 px-2">
            <Bot className="w-5 h-5 text-accentPurple" />
            <h3 className="font-bold text-sm text-white">Jarvis AI Chat</h3>
          </div>

          <button 
            onClick={startNewChat}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-zinc-900 border border-darkBorder hover:bg-zinc-800 text-white rounded-xl text-xs font-semibold transition"
          >
            <Plus className="w-4 h-4" />
            <span>New Chat</span>
          </button>

          <div className="space-y-1.5 pt-2">
            <span className="text-[10px] font-bold tracking-wider text-textMuted uppercase px-2">Recent Prompts</span>
            <div className="space-y-1">
              {historyItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleHistoryClick(item)}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-left text-xs text-textMuted hover:bg-darkCard hover:text-white transition group truncate"
                >
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 opacity-60 group-hover:text-accentPurple transition" />
                  <span className="truncate">{item}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-darkBorder/40 text-[10px] text-zinc-600">
          Powered by Google Gemini 1.5 Flash
        </div>
      </aside>

      {/* Right Core Chat Panel */}
      <section className="flex-1 flex flex-col justify-between bg-darkBg relative">
        {/* Chat Panel Header */}
        <header className="p-4 bg-darkSidebar/10 border-b border-darkBorder flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center text-accentPurple shadow-inner">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-tight">Jarvis</h3>
              <span className="text-[10px] text-accentGreen flex items-center space-x-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accentGreen animate-pulse"></span>
                <span>Ready to Assist</span>
              </span>
            </div>
          </div>
        </header>

        {/* Message Threads area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className={`flex items-start gap-4 max-w-3xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'user' 
                  ? 'bg-accentBlue/10 border border-accentBlue/20 text-accentBlue' 
                  : 'bg-accentPurple/10 border border-accentPurple/20 text-accentPurple'
              }`}>
                {msg.sender === 'user' ? <User className="w-4.5 h-4.5" /> : <Bot className="w-4.5 h-4.5" />}
              </div>

              <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.sender === 'user'
                  ? 'bg-zinc-900 border border-darkBorder text-white rounded-tr-none'
                  : 'bg-darkCard border border-darkBorder text-zinc-300 rounded-tl-none font-sans prose prose-invert'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-8 h-8 rounded-xl bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center text-accentPurple">
                <Bot className="w-4.5 h-4.5 animate-pulse" />
              </div>
              <div className="bg-darkCard border border-darkBorder p-4 rounded-2xl rounded-tl-none flex space-x-1.5 items-center">
                <div className="w-2 h-2 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input box bottom */}
        <div className="p-6 bg-gradient-to-t from-darkBg via-darkBg/95 to-transparent">
          <form onSubmit={handleSend} className="relative max-w-3xl mx-auto">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Ask Jarvis anything... Shift+Enter for new line"
              className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-2xl pl-4 pr-14 py-4 text-sm text-white focus:outline-none placeholder-zinc-700 transition resize-none max-h-48"
            />
            
            <div className="absolute right-3.5 bottom-3.5 flex items-center space-x-2">
              <span className="text-[10px] text-zinc-700 hidden sm:flex items-center space-x-0.5 select-none bg-zinc-900 border border-darkBorder/60 px-1.5 py-0.5 rounded">
                <span>Enter</span>
                <CornerDownLeft className="w-2.5 h-2.5" />
              </span>

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className={`p-2 rounded-xl text-black transition ${
                  input.trim() && !loading 
                    ? 'bg-white hover:bg-zinc-200 cursor-pointer shadow-md' 
                    : 'bg-zinc-900 text-zinc-700 cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Jarvis;
