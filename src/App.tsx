import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './state/ProgressContext';
import { AppShell } from './components/layout/AppShell';
import { Welcome } from './pages/Welcome';
import { Explore } from './pages/Explore';
import { Analyze } from './pages/Analyze';
import { Contribute } from './pages/Contribute';
import { FinalProject } from './pages/FinalProject';
import { Completion } from './pages/Completion';

function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Welcome />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/final-project" element={<FinalProject />} />
            <Route path="/completion" element={<Completion />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
