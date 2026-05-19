import React, { useState } from 'react'
import { Link, useLocation, useHistory } from "react-router-dom";

const NavBar = () => {
    let location = useLocation();
    let history = useHistory();
    const [searchVal, setSearchVal] = useState("");

    // Do not render navbar on login and signup pages
    if (location.pathname === "/" || location.pathname === "/signup") {
        return null;
    }

    // Helper to determine if a route is active
    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchVal.trim()) {
            history.push(`/search?q=${encodeURIComponent(searchVal.trim())}`);
            setSearchVal("");
        }
    };

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/news">News<span>Flock</span></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className={`nav-item ${isActive('/general') || isActive('/news') ? 'active' : ''}`}>
                                <Link className="nav-link" to="/general">General</Link>
                            </li>
                            <li className={`nav-item ${isActive('/business')}`}>
                                <Link className="nav-link" to="/business">Business</Link>
                            </li>
                            <li className={`nav-item ${isActive('/entertainment')}`}>
                                <Link className="nav-link" to="/entertainment">Entertainment</Link>
                            </li>
                            <li className={`nav-item ${isActive('/health')}`}>
                                <Link className="nav-link" to="/health">Health</Link>
                            </li>
                            <li className={`nav-item ${isActive('/science')}`}>
                                <Link className="nav-link" to="/science">Science</Link>
                            </li>
                            <li className={`nav-item ${isActive('/sports')}`}>
                                <Link className="nav-link" to="/sports">Sports</Link>
                            </li>
                            <li className={`nav-item ${isActive('/technology')}`}>
                                <Link className="nav-link" to="/technology">Technology</Link>
                            </li>
                            <li className={`nav-item ${isActive('/saved')}`}>
                                <Link className="nav-link" to="/saved">Saved</Link>
                            </li>
                            <li className={`nav-item ${isActive('/profile')}`}>
                                <Link className="nav-link" to="/profile">Profile</Link>
                            </li>
                        </ul>
                        <div className="d-flex align-items-center">
                            <form className="nav-search-form" onSubmit={handleSearchSubmit}>
                                <input 
                                    type="text" 
                                    className="nav-search-input" 
                                    placeholder="Search news..." 
                                    value={searchVal}
                                    onChange={(e) => setSearchVal(e.target.value)}
                                />
                                <svg className="nav-search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                            </form>
                            <Link 
                                className="nav-link logout-btn" 
                                to="/" 
                                role="button"
                                onClick={() => localStorage.removeItem('token')}
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}
export default NavBar