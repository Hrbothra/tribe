import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ExperienceProvider } from './context/ExperienceContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/layout/Navbar';
import PresentationControls from './components/layout/PresentationControls';
import './styles/globals.css';

function App() {
  return (
    <ThemeProvider>
      <ExperienceProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-bg-base text-text-primary transition-colors duration-500 flex flex-col items-center">
            <Navbar />
            <PresentationControls />
            <main className="w-full flex-1 flex flex-col items-center">
              <AppRoutes />
            </main>
          </div>
        </BrowserRouter>
      </ExperienceProvider>
    </ThemeProvider>
  );
}

export default App;
