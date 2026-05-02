import React from 'react';

export default function About({ setCurrentPage }) {
    return (
        <div className="min-h-screen pt-20 pb-12">
            {/* Hero */}
            <section className="bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 py-16 border-b border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold text-white mb-4">About Me</h1>
                    <p className="text-xl text-gray-300">Get to know my professional journey and expertise</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        {/* Left - Image */}
                        <div className="relative">
                            <div className="bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl p-8 border border-cyan-500/30 aspect-square flex items-center justify-center">
                                <div className="text-center">
                                    <svg className="w-40 h-40 mx-auto text-cyan-400/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <p className="text-gray-400">Profile</p>
                                </div>
                            </div>
                        </div>

                        {/* Right - Text */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">Professional Summary</h2>
                                <p className="text-gray-300 leading-relaxed text-lg">
                                    I'm a versatile IT professional with a dual focus on robust infrastructure support and modern web development. With over 5 years of experience, I've developed expertise in maintaining high-availability systems while also building responsive, data-driven web applications.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-cyan-400 mb-3">My Approach</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    I bridge the gap between technical support and software engineering to create seamless digital experiences. My background in IT support allows me to understand not just the code, but the infrastructure it runs on—making me more effective at debugging and problem-solving.
                                </p>
                            </div>

                            <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-lg p-4">
                                <p className="text-gray-300 italic">
                                    "Full-spectrum understanding combined with efficiency and adaptability—that's what I bring to every project."
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Technical Skills */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-white mb-8">Technical Skills</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Frontend */}
                            <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4m0 6L9 5m4 4L5 9" />
                                    </svg>
                                    Frontend Development
                                </h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Frameworks:</strong> React.js, Vue.js (Inertia.js integration), Tailwind CSS, Bootstrap
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>State Management:</strong> Redux, Pinia, React Context API
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Tools:</strong> Vite, Webpack, Git/GitHub, NPM/Yarn
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Backend */}
                            <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                                    </svg>
                                    Backend & APIs
                                </h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Backend:</strong> Laravel (API & Inertia), RESTful APIs
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Databases:</strong> MySQL, relational database design & optimization
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Authentication:</strong> API security, user management, OAuth integration
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* IT Support */}
                            <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5h.01" />
                                    </svg>
                                    IT & Desktop Support
                                </h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>OS:</strong> Windows 10/11, Windows Server, macOS, Linux
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Administration:</strong> Active Directory, Office 365, GPO, User Management
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Networking:</strong> TCP/IP, DNS, DHCP, VPN, LAN/WAN, Troubleshooting
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Hardware */}
                            <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                    </svg>
                                    Hardware & Support Tools
                                </h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Hardware:</strong> PC Assembly, Laptop Repair, Printer Troubleshooting
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Remote Support:</strong> TeamViewer, AnyDesk, Remote Desktop
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-400 mr-3 mt-1">▸</span>
                                        <span className="text-gray-300">
                                            <strong>Other:</strong> System Imaging, Backup Solutions, AI Tools Integration
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Why Hire Me */}
                    <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-xl p-8">
                        <h2 className="text-3xl font-bold text-white mb-8">Why Work With Me?</h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-3">
                                <h3 className="text-lg font-bold text-cyan-400">Full-Spectrum Understanding</h3>
                                <p className="text-gray-300">
                                    I don't just write code; I understand the hardware and network infrastructure it runs on.
                                </p>
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-lg font-bold text-cyan-400">Efficiency & Debugging</h3>
                                <p className="text-gray-300">
                                    My IT background enables faster debugging of both code and system environments.
                                </p>
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-lg font-bold text-cyan-400">Adaptability</h3>
                                <p className="text-gray-300">
                                    Whether it's networking or complex UI development, I deliver high-quality results consistently.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
