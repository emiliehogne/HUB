import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './state/ProgressContext';
import { AppShell } from './components/layout/AppShell';
import { Welcome } from './pages/Welcome';
import { Explore } from './pages/Explore';
import { Analyze } from './pages/Analyze';
import { Contribute } from './pages/Contribute';
import { LessonPage } from './pages/LessonPage';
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
            <Route path="/explore/lesson/:lessonId" element={<LessonPage moduleId="explore" modulePath="/explore" />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/analyze/lesson/:lessonId" element={<LessonPage moduleId="analyze" modulePath="/analyze" />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route
              path="/contribute/lesson/:lessonId"
              element={<LessonPage moduleId="contribute" modulePath="/contribute" />}
            />
            <Route path="/final-project" element={<FinalProject />} />
            <Route path="/completion" element={<Completion />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
