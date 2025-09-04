import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

//===========================================

function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    //===========================================

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmed = searchTerm.trim();
        if (trimmed !== "") {
            navigate(`/search?query=${encodeURIComponent(trimmed)}`);
            setSearchTerm("");
        }
    }

    //===========================================

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchTerm(event.target.value);
    }

    //===========================================

    const isRandomPage = location.pathname === "/random";

    //===========================================

    return (
        <nav className="navbar">
            <Link to="/" className="navbar__logo">
                Recipe Discovery
            </Link>

            <form onSubmit={handleSubmit} className="navbar__search">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    placeholder="Search recipes..."
                    aria-label="Search recipes"
                />
                <button type="submit">Search</button>
            </form>

            <div className="navbar__links">
                <Link to="/favorites">Favorites</Link>
                {!isRandomPage && <Link to="/random">Random</Link>}
            </div>
        </nav>
    );
}

//===========================================

export default Navbar;
