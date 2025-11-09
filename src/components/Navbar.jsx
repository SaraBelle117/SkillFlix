// Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar({ onNavigate}) {
    return(
        <nav className="bg-zinc-900 text-white px-4 py-3 flex gap-6 justify-center">
            <Link to="/" className="hover:text-rose-400">Home</Link>
            <Link to="/enroll" className="hover:text-rose-400">Enroll</Link>
        </nav>
    );
}