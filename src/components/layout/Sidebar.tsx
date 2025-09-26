import { motion } from 'framer-motion';
import { Plus, MessageSquare, Trash2 } from 'lucide-react';
import Button from '../ui/Button';
import { useConversations } from '../../hooks/useConversations';
import { Conversation } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  userId?: string;
  currentConversationId?: string;
  onConversationSelect: (conversation: Conversation) => void;
  onNewConversation: () => void;
}

export default function Sidebar({
  isOpen,
  userId,
  currentConversationId,
  onConversationSelect,
  onNewConversation,
}: SidebarProps) {
  const { conversations, loading, deleteConversation } = useConversations(userId);

  const handleDeleteConversation = (e: React.MouseEvent, conversationId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this conversation?')) {
      deleteConversation(conversationId);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" />
      )}
      
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed lg:relative top-0 left-0 h-full w-72 bg-gray-50 border-r border-gray-200 z-50 lg:z-0"
      >
        <div className="p-4 h-full flex flex-col">
          <Button
            onClick={onNewConversation}
            className="w-full mb-6 flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Conversation</span>
          </Button>

          <div className="flex-1 overflow-y-auto">
            <h3 className="text-sm font-medium text-gray-500 mb-3">Recent Conversations</h3>
            
            {loading ? (
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="bg-gray-200 h-12 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : conversations.length > 0 ? (
              <div className="space-y-2">
                {conversations.map((conversation) => (
                  <motion.button
                    key={conversation.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onConversationSelect(conversation)}
                    className={`
                      w-full p-3 rounded-lg text-left transition-colors group
                      flex items-center justify-between
                      ${currentConversationId === conversation.id
                        ? 'bg-blue-100 border border-blue-200'
                        : 'bg-white hover:bg-gray-100'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {conversation.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(conversation.updated_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={(e) => handleDeleteConversation(e, conversation.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition-all"
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </button>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No conversations yet</p>
                <p className="text-xs text-gray-400 mt-1">Start a new conversation to get started</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
}