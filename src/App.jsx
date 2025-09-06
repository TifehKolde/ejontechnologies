import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Public Pages */
import Home from "./Pages/Home";
import Services from "./Pages/Service";
import ProjectsPage from "./Pages/ProjectList";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import ScrollToTop from "./components/ScrollToTop";

/* Admin Pages */


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin Routes */}
        {/* <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/projects" element={<ProjectsDashboard />} /> */}

      </Routes>
    </Router>
  );
}

export default App;
