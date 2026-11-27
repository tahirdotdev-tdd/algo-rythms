import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useSidebar } from '../../context/SidebarContext';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { isOpen } = useSidebar();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--text)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Header */}
      <Header />

      {/* Main Body */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          position: 'relative',
        }}
      >
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main
          className={`flex-1 w-full transition-all duration-300 ${
            isOpen ? 'lg:ml-[280px]' : 'lg:ml-0'
          }`}
          style={{
            minHeight: 'calc(100vh - 52px)',
            minWidth: 0,
          }}
          role="main"
          id="main-content"
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
