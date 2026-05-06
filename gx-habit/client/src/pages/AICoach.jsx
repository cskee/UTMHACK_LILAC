import { useState, useRef, useEffect } from 'react';

export default function AICoach() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi Sarah! I noticed you've been doing great with your grocery budget. However, your subscription expenses are slightly high. Should we review them?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content })
      });
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble connecting to the server right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in relative">
      <div className="p-6 pb-4 border-b border-white/5 bg-[var(--color-gx-bg)]/90 backdrop-blur sticky top-0 z-10">
        <h1 className="text-2xl font-bold">AI Coach</h1>
        <p className="text-sm text-[var(--color-gx-muted)] mt-1">Your personalised financial advisor</p>
      </div>
      
      <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto pb-32 hide-scrollbar">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'self-end' : ''}`}>
            {msg.role === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-gx-purple-light)] to-[var(--color-gx-purple)] flex items-center justify-center text-sm font-bold shadow-lg shrink-0">
                GX
              </div>
            )}
            <div className={`p-4 rounded-2xl shadow-md ${
              msg.role === 'user' 
                ? 'bg-[var(--color-gx-purple)] rounded-tr-sm text-white' 
                : 'bg-[var(--color-gx-card)] rounded-tl-sm border border-white/5'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-gx-purple-light)] to-[var(--color-gx-purple)] flex items-center justify-center text-sm font-bold shadow-lg shrink-0">
              GX
            </div>
            <div className="bg-[var(--color-gx-card)] p-4 rounded-2xl rounded-tl-sm border border-white/5 shadow-md flex items-center gap-1">
              <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[var(--color-gx-bg)] via-[var(--color-gx-bg)] to-transparent pt-10 z-20 pb-24">
        <form onSubmit={handleSend} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..." 
            className="w-full bg-[var(--color-gx-card)] border border-white/10 rounded-full py-3 px-5 pr-12 text-sm focus:outline-none focus:border-[var(--color-gx-purple)]/50 transition-colors shadow-lg"
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--color-gx-purple)] flex items-center justify-center text-white disabled:opacity-50 transition-opacity"
          >
            ↑
          </button>
        </form>
      </div>
    </div>
  );
}
