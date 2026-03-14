import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar shadow-md sticky top-0 z-10">
      <Link className="brand" to="/">
        Johnny Davis
      </Link>

      <div className="navLinks">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/chat">AI Assistant</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
