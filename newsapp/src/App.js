
import './App.css';
import React, { useState, useEffect } from 'react'
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useLocation
} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar'
import NavBar from './Components/Navbar';
import News from './Components/News';
import Login from './Components/Login';
import Signup from './Components/Signup';
import Saved from './Components/Saved';
import Profile from './Components/Profile';

const SearchWrapper = (props) => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  return (
    <News 
      setProgress={props.setProgress} 
      key={location.search} 
      pageSize={props.pageSize} 
      country="us" 
      category="search" 
      searchQuery={query} 
    />
  );
};

const App=()=>{
  const pageSize = 5;
  const [progress, setProgress] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    const handleKeyDown = (e) => {
      // Focus search input when "/" is pressed, unless actively typing in an input
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.querySelector('.nav-search-input');
        if (searchInput) searchInput.focus();
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Router>
      <NavBar/>
      <LoadingBar
      height={3}
      color='#f11946'
      progress={progress} 
    />
      <Switch>
        <Route exact path="/news"><News setProgress={ setProgress} key="general" pageSize={ pageSize} country="us" category="general"/></Route> 
        <Route exact path="/business"><News setProgress={ setProgress} key="business" pageSize={ pageSize} country="us" category="business"/></Route> 
        <Route exact path="/entertainment"><News setProgress={ setProgress} key="entertainment" pageSize={ pageSize} country="us" category="entertainment"/></Route> 
        <Route exact path="/general"><News setProgress={ setProgress} key="general" pageSize={ pageSize} country="us" category="general"/></Route> 
        <Route exact path="/health"><News setProgress={ setProgress} key="health" pageSize={ pageSize} country="us" category="health"/></Route> 
        <Route exact path="/science"><News setProgress={ setProgress} key="science" pageSize={ pageSize} country="us" category="science"/></Route> 
        <Route exact path="/sports"><News setProgress={ setProgress} key="sports" pageSize={ pageSize} country="us" category="sports"/></Route> 
        <Route exact path="/technology"><News setProgress={ setProgress} key="technology" pageSize={ pageSize} country="us" category="technology"/></Route> 
        <Route exact path="/saved"> <Saved /> </Route>
        <Route exact path="/profile"> <Profile /> </Route>
        <Route path="/search">
          <SearchWrapper setProgress={setProgress} pageSize={pageSize} />
        </Route>
        <Route exact path="/">  <Login /> </Route>
        <Route exact path="/signup"> <Signup /> </Route> 
      </Switch>
      </Router>
      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop} title="Scroll to Top">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default App;