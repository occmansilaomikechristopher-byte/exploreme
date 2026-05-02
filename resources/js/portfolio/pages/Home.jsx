import React from 'react';

export default function Home({ setCurrentPage }) {
    return (
        <div className="min-h-screen pt-20 pb-12">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
                    <div className="absolute top-40 right-10 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        {/* Left - Text Content */}
                        <div className="space-y-6">
                            <div>
                                <p className="text-cyan-400 font-semibold mb-2">WELCOME TO MY PORTFOLIO</p>
                                <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">Mike</span>
                                </h1>
                            </div>

                            <div className="space-y-4">
                                <p className="text-2xl text-gray-300 font-semibold">
                                    Desktop Support Engineer | IT Support Specialist | Frontend Developer
                                </p>
                                <p className="text-lg text-gray-400 leading-relaxed">
                                    A versatile IT professional with expertise in maintaining high-availability systems and building responsive, data-driven web applications using React, Vue.js, and Laravel.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-8">
                                <button
                                    onClick={() => setCurrentPage('portfolio')}
                                    className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                                >
                                    View My Work
                                </button>
                                <button
                                    onClick={() => setCurrentPage('contact')}
                                    className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-semibold rounded-lg transition-all duration-300 text-center"
                                >
                                    Get In Touch
                                </button>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-cyan-500/30">
                                <div>
                                    <p className="text-3xl font-bold text-cyan-400">5+</p>
                                    <p className="text-gray-400 text-sm">Years Experience</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-cyan-400">10+</p>
                                    <p className="text-gray-400 text-sm">Projects Completed</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-cyan-400">50+</p>
                                    <p className="text-gray-400 text-sm">Tickets Resolved</p>
                                </div>
                            </div>
                        </div>

                        {/* Right - Image Area */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-2xl"></div>
                            <div className="relative bg-gradient-to-br from-slate-800/50 to-teal-900/50 rounded-2xl p-8 border border-cyan-500/30 backdrop-blur-sm">
                                <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <svg className="w-32 h-32 mx-auto text-cyan-400/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <p className="text-gray-400">Profile Image</p>
                                    </div>
                                </div>
                                <div className="mt-6 space-y-2">
                                    <p className="text-cyan-400 font-semibold">Mike Christopher Mansilao</p>
                                    <p className="text-gray-400 text-sm">Full-Stack Developer & IT Professional</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Preview Section */}
            <section className="py-16 border-t border-cyan-500/30 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">Core Competencies</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Frontend */}
                        <div className="group p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/40 transition-colors">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4m0 6L9 5m4 4L5 9" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Frontend Development</h3>
                            <p className="text-gray-400 text-sm mb-4">React.js, Vue.js, Tailwind CSS, Bootstrap, Vite</p>
                            <ul className="space-y-1 text-xs text-gray-500">
                                <li>✓ Responsive Design</li>
                                <li>✓ State Management</li>
                                <li>✓ Performance Optimization</li>
                            </ul>
                        </div>

                        {/* Backend */}
                        <div className="group p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/40 transition-colors">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Backend & APIs</h3>
                            <p className="text-gray-400 text-sm mb-4">Laravel, RESTful APIs, MySQL, Inertia.js</p>
                            <ul className="space-y-1 text-xs text-gray-500">
                                <li>✓ API Development</li>
                                <li>✓ Database Design</li>
                                <li>✓ Authentication</li>
                            </ul>
                        </div>

                        {/* IT Support */}
                        <div className="group p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/40 transition-colors">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">IT & Desktop Support</h3>
                            <p className="text-gray-400 text-sm mb-4">Windows/Linux, Active Directory, Networking</p>
                            <ul className="space-y-1 text-xs text-gray-500">
                                <li>✓ System Administration</li>
                                <li>✓ Troubleshooting</li>
                                <li>✓ Deployment</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
