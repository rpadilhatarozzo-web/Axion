import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import GlobalSearch from './GlobalSearch';
import NotificationCenter from './NotificationCenter';
import AiAssistantButton from './AiAssistantButton';
import { AnimatePresence } from 'framer-motion';

export default function AppLayout({ children, activePage, setActivePage, selectedCompany, setSelectedCompany }) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Ctrl + K keyboard shortcut for Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-axion-bg text-slate-100 flex font-sans overflow-x-hidden antialiased">
      {/* Sidebar - Desktop & Tablet */}
      <Sidebar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
        activePage={activePage}
        setActivePage={setActivePage}
        selectedCompany={selectedCompany}
        setSelectedCompany={setSelectedCompany}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col min-h-screen w-full relative">
        <Header
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
          isNotificationsOpen={isNotificationsOpen}
          setIsNotificationsOpen={setIsNotificationsOpen}
          isAiOpen={isAiOpen}
          setIsAiOpen={setIsAiOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          selectedCompany={selectedCompany}
          setSelectedCompany={setSelectedCompany}
        />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Floating AI Button & Dialog Drawer */}
      <AiAssistantButton
        isOpen={isAiOpen}
        setIsOpen={setIsAiOpen}
      />

      {/* Notification Slide-out Panel */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <NotificationCenter
            isOpen={isNotificationsOpen}
            setIsOpen={setIsNotificationsOpen}
          />
        )}
      </AnimatePresence>

      {/* Global Search Modal Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <GlobalSearch
            isOpen={isSearchOpen}
            setIsOpen={setIsSearchOpen}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
