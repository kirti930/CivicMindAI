import React from 'react';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div 
        className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed
          ${isUser 
            ? 'bg-blue-600 text-white rounded-br-none' 
            : 'bg-white/80 backdrop-blur-md border border-slate-100 text-slate-800 rounded-bl-none'
          }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}