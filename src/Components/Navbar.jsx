import { Link } from "react-router-dom";

function Navbar({ darkMode, toggleTheme }) {

    return (
        <nav>

            <h2>RV.</h2>

            <div className="nav-links">

                <Link to="/Home">Home</Link>

                <Link to="/about">About</Link>

                <Link to="/projects">Projects</Link>

                <Link to="/contact">Contact</Link>

                <button
                    className="theme-button"
                    onClick={toggleTheme}
                >
                    {darkMode ? "☀️" : "🌙"}
                </button>

            </div>

        </nav>
    );
}

export default Navbar;