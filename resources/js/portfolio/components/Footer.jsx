import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 border-t border-cyan-500/30 text-gray-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-cyan-400 font-bold text-lg mb-4">MIKE CHRISTOPHER</h3>
                        <p className="text-sm text-gray-500">
                            Desktop Support Engineer & Frontend Developer
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/" className="hover:text-cyan-400 transition-colors">Home</a></li>
                            <li><a href="/about" className="hover:text-cyan-400 transition-colors">About</a></li>
                            <li><a href="/portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</a></li>
                            <li><a href="/contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Web Development</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">IT Support</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Consultation</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">System Setup</a></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div id="socials">
                        <h4 className="text-white font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors"
                                title="LinkedIn"
                            >
                                <span className="text-cyan-400 text-sm">in</span>
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors"
                                title="GitHub"
                            >
                                <span className="text-cyan-400 text-sm">gh</span>
                            </a>
                            <a
                                href="mailto:your@email.com"
                                className="w-8 h-8 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-full flex items-center justify-center transition-colors"
                                title="Email"
                            >
                                <span className="text-cyan-400 text-sm">@</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-cyan-500/30 pt-8">
                    <p className="text-center text-sm text-gray-500">
                        © 2026 Mike Christopher Mansilao. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
