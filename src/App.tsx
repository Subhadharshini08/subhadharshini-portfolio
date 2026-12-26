import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AnimatedBackground } from './components/AnimatedBackground';
import { InteractiveCursorEffects } from './components/InteractiveCursorEffects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import {
  PlaceholderNotice,
  PlaceholderNoticeModal,
} from './components/PlaceholderNoticeModal';

export function App() {
  const [notice, setNotice] = useState<PlaceholderNotice | null>(null);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col overflow-x-clip text-[#1E293B] transition-colors duration-200 dark:text-[#F1F5F9]">
          <AnimatedBackground />
          <InteractiveCursorEffects />
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route
                path="/"
                element={<HomePage onPlaceholderClick={setNotice} />}
              />
              <Route
                path="/projects/:slug"
                element={<ProjectDetailPage onPlaceholderClick={setNotice} />}
              />
              <Route
                path="*"
                element={<HomePage onPlaceholderClick={setNotice} />}
              />
            </Routes>
          </div>
          <Footer onPlaceholderClick={setNotice} />
          <PlaceholderNoticeModal
            notice={notice}
            onClose={() => setNotice(null)}
          />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
