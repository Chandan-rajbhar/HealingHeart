import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, Paperclip, CheckCheck } from 'lucide-react';
import Avatar from '../components/ui/Avatar';
import Chip from '../components/ui/Chip';
import Button from '../components/ui/Button';
import { chatConversations } from '../data/mockData';

export default function ChatScreen() {
  const [messages, setMessages] = useState(chatConversations.messages);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputText.trim();
    if (!text) return;

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    // Simulated warm therapist response after a brief pause
    setTimeout(() => {
      const responseMessage = {
        id: `m-${Date.now() + 1}`,
        sender: 'therapist',
        text: 'Thank you for sharing that with me, Sarah. Holding space for you as you process this.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, responseMessage]);
    }, 1200);
  };

  return (
    <div className="w-full flex flex-col h-full justify-between pb-2">
      {/* Messages Scroll Area */}
      <div className="flex-1 px-4 py-3 flex flex-col gap-3 overflow-y-auto no-scrollbar">
        {/* Safe space privacy badge */}
        <div className="w-full flex justify-center my-1">
          <span className="text-[10px] text-[#7C7A99] bg-[#F1EEFA] px-3 py-1 rounded-full font-medium text-center">
            🔒 Safe Space: End-to-end confidential therapeutic dialogue
          </span>
        </div>

        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 w-full ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <Avatar
                  src={chatConversations.therapist.avatar}
                  alt={chatConversations.therapist.name}
                  size="xs"
                />
              )}

              <div
                className={`max-w-[75%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs ${
                  isUser
                    ? 'bg-gradient-to-tr from-[#6D5BFF] to-[#8B7BFF] text-white rounded-br-xs'
                    : 'bg-white text-[#1E1B3A] border border-[#EFEBF9] rounded-bl-xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <div
                  className={`flex items-center justify-end gap-1 text-[9px] mt-1 ${
                    isUser ? 'text-white/70' : 'text-[#9D9BB6]'
                  }`}
                >
                  <span>{msg.time}</span>
                  {isUser && <CheckCheck size={11} strokeWidth={2.4} />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestion Chips */}
      <div className="px-4 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {chatConversations.quickSuggestions.map((suggestion) => (
          <Chip
            key={suggestion}
            label={suggestion}
            onClick={() => handleSendMessage(suggestion)}
            className="text-[11px] py-1"
          />
        ))}
      </div>

      {/* Chat Input Bar */}
      <div className="px-4 pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2 bg-white border border-[#EAE6F8] rounded-2xl p-1.5 pl-3 shadow-[0_4px_16px_rgba(109,91,255,0.05)]"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Write a message to Aliki..."
            className="flex-1 text-xs text-[#1E1B3A] placeholder-[#9D9BB6] bg-transparent focus:outline-none"
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-9 h-9 rounded-xl bg-[#6D5BFF] text-white flex items-center justify-center hover:bg-[#5844E3] disabled:opacity-40 disabled:hover:bg-[#6D5BFF] transition-all cursor-pointer shrink-0"
          >
            <Send size={15} strokeWidth={2.4} />
          </button>
        </form>
      </div>
    </div>
  );
}
