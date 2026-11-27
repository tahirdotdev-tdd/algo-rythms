import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { ProgressProvider } from './context/ProgressContext';
import { SidebarProvider } from './context/SidebarContext';
import AppLayout from './components/layout/AppLayout';

// Lazy loaded page components
const HomePage         = lazy(() => import('./pages/HomePage'));
const LearnPage        = lazy(() => import('./pages/LearnPage'));
const CodePage         = lazy(() => import('./pages/CodePage'));
const CheatSheetPage   = lazy(() => import('./pages/CheatSheetPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const ComplexityPage   = lazy(() => import('./pages/ComplexityPage'));
const NotFoundPage     = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        color: 'var(--text-faint)',
        fontSize: 14,
      }}
    >
      Loading…
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <ProgressProvider>
          <SidebarProvider>
            <AppLayout>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/learn/:lessonId" element={<LearnPage />} />
                  <Route path="/code" element={<CodePage />} />
                  <Route path="/cheatsheet" element={<CheatSheetPage />} />
                  <Route path="/achievements" element={<AchievementsPage />} />
                  <Route path="/complexity" element={<ComplexityPage />} />
                  <Route path="/404" element={<NotFoundPage />} />
                  <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
              </Suspense>
            </AppLayout>
          </SidebarProvider>
        </ProgressProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
