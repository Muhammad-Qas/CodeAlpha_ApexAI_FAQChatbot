import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EmptyState from './components/EmptyState';
import ChatWindow from './components/ChatWindow';
import MessageComposer from './components/MessageComposer';
import { askQuestion, fetchHealthStatus } from './services/api';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All Categories');
  const [conversations, setConversations] = useState([
    { id: 'conv-1', title: 'Password Reset Query', timestamp: '10:42 AM' }
  ]);
  const [activeConversationId, setActiveConversationId] = useState('conv-1');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isServerOnline, setIsServerOnline] = useState(true);

  // Check backend server status on mount
  useEffect(() => {
    fetchHealthStatus().then((res) => {
      setIsServerOnline(res.status === 'online');
    });
  }, []);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await askQuestion(text);

      const aiMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        content: response.matched ? response.answer : response.question || "Sorry, I couldn't find a confident answer in our FAQ knowledge base.",
        matched: response.matched,
        score: response.score,
        confidence_level: response.confidence_level,
        confidence_percentage: response.confidence_percentage,
        category: response.category,
        suggestions: response.suggestions || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Update conversation title if first message
      if (messages.length === 0) {
        const shortTitle = text.length > 28 ? `${text.substring(0, 25)}...` : text;
        setConversations((prev) => [
          {
            id: activeConversationId,
            title: shortTitle,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          },
          ...prev.filter(c => c.id !== activeConversationId)
        ]);
      }
    } catch (error) {
      console.error('Error processing query:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectQuestion = (qText) => {
    handleSendMessage(qText);
  };

  const handleNewConversation = () => {
    const newId = `conv-${Date.now()}`;
    setActiveConversationId(newId);
    setMessages([]);
  };

  const handleClearConversation = () => {
    setMessages([]);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 antialiased font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
        }}
        onSelectQuestion={handleSelectQuestion}
        onNewConversation={handleNewConversation}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(id) => setActiveConversationId(id)}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full relative overflow-hidden bg-slate-50/50">
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onNewConversation={handleNewConversation}
          onClearConversation={handleClearConversation}
          messageCount={messages.length}
          isServerOnline={isServerOnline}
        />

        {/* Content View: Empty State vs Active Chat Stream */}
        {messages.length === 0 ? (
          <EmptyState
            onSelectQuestion={handleSelectQuestion}
            activeCategory={activeCategory}
          />
        ) : (
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            onSelectQuestion={handleSelectQuestion}
          />
        )}

        {/* Floating Message Composer */}
        <MessageComposer
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}
