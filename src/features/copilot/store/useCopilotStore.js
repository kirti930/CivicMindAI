import { create } from 'zustand';
import { generateCopilotResponse } from '../services/copilot.service';

export const useCopilotStore = create((set, get) => ({
  isOpen: false,
  isTyping: false,
  messages: [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: "Hello! I'm your CivicMind Copilot. I can analyze current infrastructure reports, prioritize repairs, or summarize today's issues. How can I help?",
      timestamp: new Date().toISOString(),
    }
  ],

  toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
  
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),

  sendMessage: async (content) => {
    const { messages, addMessage } = get();
    
    const userMsg = {
      id: `usr_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    
    addMessage(userMsg);
    set({ isTyping: true });

    try {
      // Pass the chat history (excluding the very first welcome message if desired, but passing all is fine)
      const responseText = await generateCopilotResponse(content, messages);
      
      addMessage({
        id: `ast_${Date.now()}`,
        role: 'assistant',
        content: responseText,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Copilot Error:", error);
      addMessage({
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting to the database right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
      });
    } finally {
      set({ isTyping: false });
    }
  }
}));