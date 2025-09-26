import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import ChatArea from './chat/ChatArea';
import { useAuth } from '../hooks/useAuth';
import { useConversations } from '../hooks/useConversations';
import { Conversation } from '../types';

export default function ChatApp() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  
  const { user } = useAuth();
  const { createConversation } = useConversations(user?.id);

  const handleNewConversation = async () => {
    if (!user) return;

    const title = `Chat ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })}`;
    
    const conversation = await createConversation(title);
    if (conversation) {
      setCurrentConversation(conversation);
    }
  };

  const handleConversationSelect = (conversation: Conversation) => {
    setCurrentConversation(conversation);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <Header
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          userId={user?.id}
          currentConversationId={currentConversation?.id}
          onConversationSelect={handleConversationSelect}
          onNewConversation={handleNewConversation}
        />
        
        <div className="flex-1 lg:ml-0" style={{ marginLeft: isSidebarOpen ? '0' : '0' }}>
          <ChatArea conversation={currentConversation} />
        </div>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}