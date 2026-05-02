import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

const PATH_TO_PAGE = {
    '/': 'home',
    '/about': 'about',
    '/portfolio': 'portfolio',
    '/contact': 'contact',
};

const PAGE_TO_PATH = {
    home: '/',
    about: '/about',
    portfolio: '/portfolio',
    contact: '/contact',
};

function getPageFromPathname(pathname) {
    return PATH_TO_PAGE[pathname] ?? 'home';
}

// Portfolio app with navigation and state management
export default function PortfolioApp() {
    const [currentPage, setCurrentPage] = useState(() => getPageFromPathname(window.location.pathname));

    useEffect(() => {
        const handlePopState = () => {
            setCurrentPage(getPageFromPathname(window.location.pathname));
        };

        window.addEventListener('popstate', handlePopState);

        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigateToPage = (page) => {
        const nextPage = page ?? 'home';
        const nextPath = PAGE_TO_PATH[nextPage] ?? '/';

        if (window.location.pathname !== nextPath) {
            window.history.pushState({}, '', nextPath);
        }

        setCurrentPage(nextPage);
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home setCurrentPage={navigateToPage} />;
            case 'about':
                return <About setCurrentPage={navigateToPage} />;
            case 'portfolio':
                return <Portfolio setCurrentPage={navigateToPage} />;
            case 'contact':
                return <Contact setCurrentPage={navigateToPage} />;
            default:
                return <Home setCurrentPage={navigateToPage} />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white">
            <Navigation currentPage={currentPage} setCurrentPage={navigateToPage} />
            <main>{renderPage()}</main>
            <Footer />
        </div>
    );
}
