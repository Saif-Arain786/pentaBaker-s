
import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../services/geminiService';
import { ChatIcon, SendIcon } from './Icons';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm Luisa's AI assistant. How can I help you today?" }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (userInput.trim() === '' || isLoading) return;
    
    const newMessages: Message[] = [...messages, { role: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    const botResponse = await sendChatMessage(userInput);

    setMessages([...newMessages, { role: 'model', text: botResponse }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-red-500 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-40 transform transition-transform hover:scale-110"
        aria-label="Open Chatbot"
      >
        <ChatIcon className="w-8 h-8" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 w-full max-w-sm h-[60vh] bg-white rounded-2xl shadow-2xl flex flex-col z-50 transform transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        {/* Header */}
        <header className="bg-red-200 p-4 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-lg font-bold text-red-900">PentaBaker's Helper</h2>
          <button onClick={() => setIsOpen(false)} className="text-red-800 font-bold text-2xl leading-none">&times;</button>
        </header>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-pink-50">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-red-900'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                  <div className="px-4 py-2 rounded-2xl bg-gray-200 text-red-900">
                      <span className="animate-pulse">. . .</span>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-red-200 bg-white rounded-b-2xl">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question..."
              className="w-full p-3 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || userInput.trim() === ''}
              className="bg-red-500 text-white p-3 rounded-lg shadow-md hover:bg-red-600 disabled:bg-red-300"
              aria-label="Send message"
            >
              <SendIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;