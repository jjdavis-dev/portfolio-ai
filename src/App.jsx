import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import RepoDetails from "./pages/RepoDetails";
import Chat from "./pages/Chat";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:repoName" element={<RepoDetails />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}