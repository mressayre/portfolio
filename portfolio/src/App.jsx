import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Main from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Showcase from './pages/Showcase';
import { project_data_list } from './data/projectData';

function App() {

  return (
    <Router>
      <Routes>
        <Route element={<Main />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          {project_data_list.map(({slug, Component}) => (
            <Route
              key={slug}
              path={`/projects/${slug}`}
              element={<Component/>}
            />
          ))}
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
