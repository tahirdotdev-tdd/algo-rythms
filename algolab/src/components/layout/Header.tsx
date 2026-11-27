import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Menu,
  BookOpen,
  Code2,
  FileText,
  Trophy,
  BarChart2,
  Search,
  ChevronDown,
  Sun,
  Moon,
  Star,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';
import { useTheme } from '../../context/ThemeContext';
import CommandPalette from '../ui/CommandPalette';
import { AnimatePresence, motion } from 'framer-motion';

/** Atom / molecule SVG icon for the logo */
function AtomIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}

const NAV_TABS: NavItem[] = [
  { id: 'learn',        label: 'Learn',        path: '/',             icon: <BookOpen  size={16} /> },
  { id: 'code',         label: 'Code',         path: '/code',         icon: <Code2     size={16} /> },
  { id: 'cheatsheet',   label: 'Cheat Sheet',  path: '/cheatsheet',   icon: <FileText  size={16} /> },
  { id: 'achievements', label: 'Achievements', path: '/achievements', icon: <Trophy    size={16} /> },
  { id: 'complexity',   label: 'Complexity',   path: '/complexity',   icon: <BarChart2 size={16} /> },
];

const LANGUAGES = ['EN'];

export default function Header() {
  const { toggle: toggleSidebar } = useSidebar();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const langRef = useRef<HTMLDivElement>(null);

  const openPalette  = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  /* Determine active tab */
  const activeTab = (() => {
    const p = location.pathname;
    if (p.startsWith('/code')) return 'code';
    if (p.startsWith('/cheatsheet')) return 'cheatsheet';
    if (p.startsWith('/achievements')) return 'achievements';
    if (p.startsWith('/complexity')) return 'complexity';
    return 'learn';
  })();

  /* Keyboard shortcuts */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isEditable =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      if (e.key === 't' && !isEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        toggleTheme();
      }
      if (
        (e.key === '/' && !isEditable) ||
        ((e.ctrlKey || e.metaKey) && e.key === 'k')
      ) {
        e.preventDefault();
        openPalette();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleTheme, openPalette]);

  /* Close lang dropdown when clicking outside */
  useEffect(() => {
    if (!langOpen) return;
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [langOpen]);

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 52,
          padding: '0 12px',
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border)',
          width: '100%',
          maxWidth: '100vw',
          boxSizing: 'border-box',
          transition: 'background var(--dur-std), border-color var(--dur-std)',
        }}
      >
        {/* Left section: Hamburger + Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {/* Hamburger */}
          <button
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            style={iconBtn}
          >
            <Menu size={18} />
          </button>

          {/* Logo */}
          <div
            onClick={() => navigate('/')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--coral)',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <AtomIcon size={18} />
            <span
              style={{
                fontWeight: 800,
                fontSize: '1rem',
                color: 'var(--text)',
                letterSpacing: '-0.02em',
              }}
            >
              Algo
            </span>
            <span
              style={{
                background: 'var(--coral)',
                color: '#fff',
                borderRadius: '999px',
                padding: '1px 7px',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.03em',
              }}
            >
              rythms
            </span>
          </div>
        </div>

        {/* Center section: Primary Nav Tabs (Hidden on small mobile, icons on tablet, labeled on desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
          style={{ margin: '0 8px' }}
        >
          {NAV_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
                title={tab.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 10px',
                  borderRadius: 7,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '0.835rem',
                  fontWeight: isActive ? 600 : 500,
                  background: isActive ? 'var(--coral-soft)' : 'transparent',
                  color: isActive ? 'var(--coral)' : 'var(--text-muted)',
                  transition: 'background var(--dur-fast), color var(--dur-fast)',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.icon}
                <span className="hidden lg:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right section: Search + Language + Theme + Social */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {/* Search button */}
          <button
            onClick={openPalette}
            aria-label="Search topics, algorithms"
            title="Search (Ctrl+K or /)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 9px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'var(--bg-hover)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontFamily: 'inherit',
              transition: 'border-color var(--dur-fast)',
            }}
          >
            <Search size={14} aria-hidden="true" />
            <span className="hidden xl:inline" style={{ whiteSpace: 'nowrap' }}>
              Search topics, algorithms…
            </span>
            <kbd
              className="hidden sm:inline"
              style={{
                fontSize: '0.65rem',
                background: 'var(--bg-overlay)',
                border: '1px solid var(--border)',
                borderRadius: 4,
                padding: '1px 5px',
                fontFamily: 'monospace',
                color: 'var(--text-faint)',
              }}
            >
              ⌘K
            </kbd>
          </button>

          {/* Language dropdown */}
          <div ref={langRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen((v) => !v)}
              aria-label="Select language"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              style={{ ...iconBtn, gap: 4, padding: '5px 8px', fontSize: '0.78rem', fontWeight: 600 }}
            >
              {lang}
              <ChevronDown
                size={12}
                aria-hidden="true"
                style={{
                  transform: langOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  role="listbox"
                  aria-label="Language options"
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 4,
                    background: 'var(--bg-overlay)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '4px 0',
                    minWidth: 70,
                    listStyle: 'none',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                    zIndex: 50,
                  }}
                >
                  {LANGUAGES.map((l) => (
                    <li key={l}>
                      <button
                        role="option"
                        aria-selected={l === lang}
                        onClick={() => { setLang(l); setLangOpen(false); }}
                        style={{
                          width: '100%',
                          padding: '7px 14px',
                          background: l === lang ? 'var(--coral-soft)' : 'transparent',
                          color: l === lang ? 'var(--coral)' : 'var(--text-muted)',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          textAlign: 'left',
                        }}
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title="Toggle theme (T)"
            style={iconBtn}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Star on GitHub CTA */}
          <a
            href="https://github.com/tahirdotdev-tdd/algo-rythms"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star Algorythms on GitHub"
            title="Star on GitHub"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              border: '1px solid rgba(239, 111, 85, 0.4)',
              background: 'rgba(239, 111, 85, 0.12)',
              color: 'var(--text)',
              textDecoration: 'none',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              boxShadow: '0 0 12px rgba(239, 111, 85, 0.16)',
              transition: 'background var(--dur-fast), border-color var(--dur-fast), transform var(--dur-fast)',
              flexShrink: 0,
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <Star size={13} fill="var(--coral)" stroke="var(--coral)" aria-hidden="true" style={{ flexShrink: 0 }} />
            <span className="hidden sm:inline">Star on Github</span>
          </a>
        </div>
      </header>

      <CommandPalette isOpen={paletteOpen} onClose={closePalette} />
    </>
  );
}

const iconBtn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '6px',
  borderRadius: 7,
  border: 'none',
  background: 'transparent',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  transition: 'background var(--dur-fast), color var(--dur-fast)',
};
