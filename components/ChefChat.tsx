import React, { useState, useRef, useEffect } from 'react';
import { Send, User, ChefHat, Loader2 } from 'lucide-react';
import { chatWithChef } from '../services/geminiService';

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

interface ChefChatProps {
    dishName: string;
}

export const ChefChat: React.FC<ChefChatProps> = ({ dishName }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        // Format history for the API
        const apiHistory = messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

        const response = await chatWithChef(dishName, apiHistory, userMsg);
        
        setMessages(prev => [...prev, { role: 'model', text: response }]);
        setIsLoading(false);
    };

    return (
        <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 shadow-inner h-96 flex flex-col">
            <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-stone-200">
                <ChefHat className="w-6 h-6 text-bamboo-green" />
                <h3 className="font-serif font-bold text-gray-800">Ask Chef about {dishName}</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
                {messages.length === 0 && (
                    <div className="text-center text-gray-400 italic mt-8">
                        "What is the best way to eat this?"<br/>
                        "Can I make this vegetarian?"
                    </div>
                )}
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                            msg.role === 'user' 
                                ? 'bg-bamboo-green text-white rounded-tr-none' 
                                : 'bg-white text-gray-800 shadow-sm border border-stone-100 rounded-tl-none'
                        }`}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-500 shadow-sm border border-stone-100 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-2">
                             <Loader2 className="w-4 h-4 animate-spin" />
                             <span className="text-xs">Chef is thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask a question..."
                    className="w-full bg-white border border-stone-300 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-bamboo-green focus:border-transparent transition-all"
                />
                <button 
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="absolute right-1 top-1 p-2 bg-bamboo-green text-white rounded-full hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};