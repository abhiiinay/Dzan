import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './styles/global.css';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Journal from './pages/Journal';
import Post from './pages/Post';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import ScrollReveal from './components/ScrollReveal';

// One <Route> per page. To add a page: create it in src/pages, import it here,
// add its <Route>, then point its menu link in src/data/site.js to the new path.
export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <ScrollReveal />
      <div className="site">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          {/* Footer-only pages */}
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<Post />} />
          <Route path="/blog" element={<Navigate to="/journal" replace />} />
          <Route path="/faq" element={<Faq />} />
          {/* Any other address → "page not found" */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}