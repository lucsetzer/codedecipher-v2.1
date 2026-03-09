import { useState } from 'react';
import { Sun, Moon, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons';
import { FileTree } from './app/components/FileTree';
import { CodePanel } from './app/components/CodePanel';
import { InsightsPanel } from './app/components/InsightsPanel';
import { LoadingDemo } from './app/components/LoadingDemo';

export default function App() {
  const [showDemo, setShowDemo] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Show loading demo first
  if (showDemo) {
    return <LoadingDemo />;
  }

  const toggleTheme = () => setIsDark(!isDark);
  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div 
      className="h-screen flex flex-col overflow-hidden"
      style={{
        backgroundColor: isDark ? '#1a2b3c' : '#f3f4f6',
        fontFamily: 'Inter, sans-serif',
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Top Bar */}
      <header 
        className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b"
        style={{ 
          borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
          minHeight: '64px',
        }}
      >
        <div className="flex items-center gap-3">
          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg transition-all hover:bg-white/10"
            style={{ 
              color: isDark ? '#e0e0e0' : '#1a2b3c',
              minWidth: '44px',
              minHeight: '44px',
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <FontAwesomeIcon icon={faLightbulb} className="text-xl md:text-2xl" style={{ color: '#fbbf24' }} />
          <h1 
            className="text-lg md:text-2xl font-bold"
            style={{ color: isDark ? '#ffffff' : '#1a2b3c' }}
          >
            CodeDecipher
          </h1>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          {/* Theme Toggle - Mobile */}
          <button
            onClick={toggleTheme}
            className="md:hidden p-2 rounded-lg transition-all hover:bg-white/10"
            style={{ 
              color: isDark ? '#e0e0e0' : '#1a2b3c',
              minWidth: '44px',
              minHeight: '44px',
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {/* User Avatar */}
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center font-semibold"
            style={{ 
              backgroundColor: '#0cc0df',
              color: '#1a2b3c',
              minWidth: '44px',
              minHeight: '44px',
            }}
          >
            JD
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - File Tree (Desktop) / Mobile Menu */}
        <aside 
          className={`
            fixed md:relative inset-y-0 left-0 z-40
            border-r overflow-hidden transition-all duration-300 flex flex-col
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
          style={{ 
            width: mobileMenuOpen ? '80%' : sidebarCollapsed ? '60px' : '20%',
            top: mobileMenuOpen ? '64px' : '0',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
            backgroundColor: isDark ? '#152435' : '#ffffff',
            maxWidth: mobileMenuOpen ? '320px' : undefined,
          }}
        >
          <div className="flex-1 overflow-hidden">
            {(!sidebarCollapsed || mobileMenuOpen) && <FileTree />}
          </div>
          
          {/* Sidebar Footer with Theme Toggle and Collapse Button */}
          <div 
            className="border-t p-4 flex items-center gap-2"
            style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }}
          >
            {(!sidebarCollapsed || mobileMenuOpen) && (
              <button
                onClick={toggleTheme}
                className="flex-1 p-2 rounded-lg transition-all hover:bg-white/10 flex items-center justify-center gap-2"
                style={{ 
                  color: isDark ? '#e0e0e0' : '#1a2b3c',
                  minHeight: '44px',
                }}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                <span className="text-sm">{isDark ? 'Light' : 'Dark'}</span>
              </button>
            )}
            <button
              onClick={toggleSidebar}
              className="hidden md:block p-2 rounded-lg transition-all hover:bg-white/10"
              style={{ 
                color: isDark ? '#e0e0e0' : '#1a2b3c',
                minWidth: '44px',
                minHeight: '44px',
              }}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>
        </aside>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-30"
            style={{ top: '64px' }}
            onClick={toggleMobileMenu}
          />
        )}

        {/* Center Panel - Code (Stacks vertically on mobile) */}
        <main 
          className="flex-1 overflow-hidden transition-all duration-300 flex flex-col md:flex-row"
          style={{
            backgroundColor: isDark ? '#1a2b3c' : '#f9fafb',
          }}
        >
          <div className="flex-1 md:w-[50%] overflow-hidden">
            <CodePanel />
          </div>

          {/* Right Panel - Insights (Stacks below code on mobile) */}
          <aside 
            className="flex-1 md:w-[30%] border-t md:border-t-0 md:border-l overflow-hidden transition-all duration-300"
            style={{ 
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              backgroundColor: isDark ? '#152435' : '#ffffff',
            }}
          >
            <InsightsPanel />
          </aside>
        </main>
      </div>
    </div>
  );
}