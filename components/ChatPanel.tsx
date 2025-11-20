import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, X } from 'lucide-react';
import { ChatMessage } from '../types';
import { chatWithBook } from '../services/geminiService';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Welcome. I am your guide to 'The Dawn of Everything'. Ask me about schismogenesis, the three freedoms, or specific archaeological sites.",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Format history for the service
      const historyForService = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await chatWithBook(historyForService, userMsg.text);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText, timestamp: Date.now() }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "I encountered an error processing your request.", timestamp: Date.now(), isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-earth-200 flex flex-col z-50">
      {/* Header */}
      <div className="p-4 bg-earth-100 border-b border-earth-200 flex justify-between items-center">
        <h3 className="font-serif font-bold text-earth-900 flex items-center gap-2">
          <Bot size={20} className="text-earth-600" />
          Research Assistant
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-earth-200 rounded text-earth-700 transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-earth-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-earth-600 text-white rounded-br-none' 
                : 'bg-white border border-earth-200 text-earth-900 rounded-bl-none'
            }`}>
              {msg.role === 'model' && <div className="text-xs font-bold mb-1 text-earth-500 uppercase tracking-wider">Assistant</div>}
              <div className="markdown-body">
                {msg.text.split('\n').map((line, i) => (
                  <p key={i} className="min-h-[1rem]">{line}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-earth-200 p-3 rounded-lg rounded-bl-none shadow-sm">
               <Loader2 className="animate-spin text-earth-600" size={18} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-earth-200">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about the book..."
            className="w-full pl-4 pr-12 py-3 bg-earth-50 border border-earth-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-transparent text-earth-900 placeholder-earth-400 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 bg-earth-600 text-white rounded-md hover:bg-earth-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="text-xs text-center mt-2 text-earth-400">
          AI can make mistakes. Verify with the text.
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
