import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Header } from './components/Header';
import { TabNavigation } from './components/TabNavigation';
import { ProgressBar } from './components/ProgressBar';
import { TheoreticalFrameworks } from './pages/TheoreticalFrameworks';
import { YouthEducators } from './pages/YouthEducators';
import { EngineeringPlace } from './pages/EngineeringPlace';
import { PracticeBased } from './pages/PracticeBased';
import { Resources } from './pages/Resources';

function App() {
  return (
    <ProgressProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <TabNavigation />
          <ProgressBar />
          <main className="flex-1 pb-12">
            <Routes>
              <Route path="/" element={<TheoreticalFrameworks />} />
              <Route path="/youth-educators" element={<YouthEducators />} />
              <Route path="/engineering-place" element={<EngineeringPlace />} />
              <Route path="/practice-based" element={<PracticeBased />} />
              <Route path="/resources" element={<Resources />} />
            </Routes>
          </main>
          <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4 text-center">
              <p className="mb-2">
                Based on the research of Dr. Christina Restrepo Nazar
              </p>
              <p className="text-sm text-gray-400">
                Youth as Teacher Educators: A Social Design Experiment (2018)
              </p>
              <p className="text-xs text-gray-500 mt-4">
                Created for preservice teacher education programs
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </ProgressProvider>
  );
}

export default App;
