import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { useMessages } from '../../hooks/useMessages';
import { sendMessageToAI } from '../../services/openrouter';
import { Conversation } from '../../types';
import toast from 'react-hot-toast';

interface ChatAreaProps {
  conversation: Conversation | null;
}

export default function ChatArea({ conversation }: ChatAreaProps) {
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, loading, addMessage } = useMessages(conversation?.id || null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!conversation) return;

    try {
      // Add user message
      await addMessage(content, 'user');
      
      // Show typing indicator
      setIsTyping(true);
      
      // Get AI response
      const aiResponse = await sendMessageToAI(content);
      
      // Add AI response
      await addMessage(aiResponse, 'assistant');
      
    } catch (error: any) {
      toast.error(error.message || 'Failed to send message');
    } finally {
      setIsTyping(false);
    }
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to ChatBot</h3>
          <p className="text-gray-500 max-w-sm">
            Select an existing conversation or start a new one to begin chatting with AI.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="border-b border-gray-200 p-4 bg-white">
        <h2 className="text-lg font-semibold text-gray-900">
          {conversation.title}
        </h2>
        <p className="text-sm text-gray-500">
          Started {new Date(conversation.created_at).toLocaleDateString()}
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="bg-gray-200 h-4 rounded-lg animate-pulse" />
                  <div className="bg-gray-200 h-4 w-3/4 rounded-lg animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : messages.length > 0 ? (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isTyping && (
              <ChatMessage
                message={{
                  id: 'typing',
                  conversation_id: conversation.id,
                  content: 'AI is thinking...',
                  role: 'assistant',
                  created_at: new Date().toISOString(),
                }}
                isTyping
              />
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No messages yet</p>
              <p className="text-sm text-gray-400 mt-1">Send a message to start the conversation</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isTyping}
        placeholder={isTyping ? "AI is thinking..." : "Type your message..."}
      />
    </div>
  );
}