import React, { useState } from 'react';

export default function Navigation({ currentPage, setCurrentPage }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavClick = (page) => {
        setCurrentPage(page);
        setIsOpen(false);
    };

    return (
        <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 border-b border-cyan-500/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <button
                        onClick={() => handleNavClick('home')}
                        className="text-2xl font-bold hover:opacity-80 transition-opacity"
                    >
                        <span className="text-cyan-400">MIKE</span>
                        <span className="text-cyan-300 ml-1">CHRISTOPHER</span>
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={() => handleNavClick('home')}
                            className={`transition-colors font-medium ${
                                currentPage === 'home'
                                    ? 'text-cyan-400'
                                    : 'text-gray-300 hover:text-cyan-400'
                            }`}
                        >
                            HOME
                        </button>
                        <button
                            onClick={() => handleNavClick('about')}
                            className={`transition-colors font-medium ${
                                currentPage === 'about'
                                    ? 'text-cyan-400'
                                    : 'text-gray-300 hover:text-cyan-400'
                            }`}
                        >
                            ABOUT
                        </button>
                        <button
                            onClick={() => handleNavClick('portfolio')}
                            className={`transition-colors font-medium ${
                                currentPage === 'portfolio'
                                    ? 'text-cyan-400'
                                    : 'text-gray-300 hover:text-cyan-400'
                            }`}
                        >
                            PORTFOLIO
                        </button>
                        <button
                            onClick={() => handleNavClick('contact')}
                            className={`transition-colors font-medium ${
                                currentPage === 'contact'
                                    ? 'text-cyan-400'
                                    : 'text-gray-300 hover:text-cyan-400'
                            }`}
                        >
                            CONTACT
                        </button>
                        <a href="#socials" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">
                            SOCIALS
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-cyan-400 hover:text-cyan-300"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4 space-y-2">
                        <button
                            onClick={() => handleNavClick('home')}
                            className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors px-4 py-2"
                        >
                            HOME
                        </button>
                        <button
                            onClick={() => handleNavClick('about')}
                            className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors px-4 py-2"
                        >
                            ABOUT
                        </button>
                        <button
                            onClick={() => handleNavClick('portfolio')}
                            className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors px-4 py-2"
                        >
                            PORTFOLIO
                        </button>
                        <button
                            onClick={() => handleNavClick('contact')}
                            className="block w-full text-left text-gray-300 hover:text-cyan-400 transition-colors px-4 py-2"
                        >
                            CONTACT
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}
