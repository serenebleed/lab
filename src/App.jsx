import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import NotFound from './pages/NotFound.jsx';
import PostPage from './pages/PostPage.jsx';
import TimerPage from './pages/TimerPage.jsx';
import TodoPage from './pages/TodoPage.jsx';
import LabFramePage from './pages/LabFramePage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/todos" replace />} />
        <Route path="/todos" element={<TodoPage />} />
        <Route path="/lab2" element={<LabFramePage title="Лаба 2" src="/lab2/index.html" />} />
        <Route path="/lab2-2" element={<LabFramePage title="Лаба 2.2" src="/lab2.2/index.html" />} />
        <Route path="/post" element={<PostPage />} />
        <Route path="/timer" element={<TimerPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;