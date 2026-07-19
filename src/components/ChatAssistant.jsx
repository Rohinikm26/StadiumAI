import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { getStadiumAssistantResponse } from '../services/gemini';

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'ai',
      text: "Welcome to StadiumAI for FIFA 2026! I can help you with directions, food, accessibility, and current wait times. I also speak multiple languages. How can I assist you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now().toString(), type: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await getStadiumAssistantResponse(userMessage.text);
      const aiMessage = { id: (Date.now() + 1).toString(), type: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { id: (Date.now() + 1).toString(), type: 'ai', text: "Sorry, I am having trouble connecting right now. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Bot color="var(--primary)" size={24} />
        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>AI Concierge</h3>
      </div>
      
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.type}`} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            {msg.type === 'ai' && <Bot size={18} style={{ marginTop: '2px', opacity: 0.8 }} />}
            <div>{msg.text}</div>
          </div>
        ))}
        {isLoading && (
          <div className="message ai" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
            <span>Thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <input 
          type="text" 
          className="chat-input"
          placeholder="Ask me anything..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          disabled={isLoading}
        />
        <button 
          className="send-button" 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          title="Send Message"
        >
          <Send size={18} />
        </button>
      </div>
      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
