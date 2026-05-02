import React, { useState } from 'react';

export default function Portfolio({ setCurrentPage }) {
    const [activeCategory, setActiveCategory] = useState('all');

    const projects = [
        {
            id: 1,
            title: 'Full-Stack Product Requisition System',
            category: 'fullstack',
            description: 'Mobile-responsive system for managing product requests between owners and administrators.',
            technologies: ['Laravel', 'Inertia.js', 'Vue.js', 'MySQL', 'Tailwind CSS'],
            features: [
                'Functional workflows for product selection',
                'Quantity queuing system',
                'Administrative approval states',
                'Requisition history tracking',
                'Inventory status management'
            ],
            image: '📊',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            id: 2,
            title: 'Modern E-Commerce Frontend (AstraShift Shoes)',
            category: 'frontend',
            description: 'Futuristic UI for a smart footwear brand focusing on adaptability and modern lifestyle.',
            technologies: ['React.js', 'Tailwind CSS', 'Redux', 'Responsive Design'],
            features: [
                'Dynamic product filtering',
                'Ocean-blue themed interface',
                'Mobile-responsive layout',
                'Modern UI components',
                'Smooth animations'
            ],
            image: '👟',
            color: 'from-cyan-500 to-teal-500'
        },
        {
            id: 3,
            title: 'IT Support Ticketing Dashboard',
            category: 'fullstack',
            description: 'Lightweight dashboard for tracking hardware repair and software deployment tasks.',
            technologies: ['Vue.js', 'Tailwind CSS', 'Laravel API', 'Real-time Updates'],
            features: [
                'Ticket tracking system',
                'Hardware repair status',
                'Software deployment tasks',
                'Streamlined workflows',
                'Real-time notifications'
            ],
            image: '🎯',
            color: 'from-teal-500 to-green-500'
        },
        {
            id: 4,
            title: 'System Configuration & Deployment',
            category: 'itsupport',
            description: 'Enterprise system setup, configuration, and deployment solutions.',
            technologies: ['Windows Server', 'Active Directory', 'Group Policy', 'PowerShell'],
            features: [
                '99% uptime achievement',
                'Proactive system maintenance',
                'System imaging & deployment',
                'User account management',
                'Security configuration'
            ],
            image: '⚙️',
            color: 'from-orange-500 to-red-500'
        },
        {
            id: 5,
            title: 'Network Infrastructure Setup',
            category: 'itsupport',
            description: 'Secure network configuration and infrastructure management.',
            technologies: ['TCP/IP', 'DNS', 'DHCP', 'VPN', 'Network Security'],
            features: [
                'LAN/WAN configuration',
                'VPN setup & management',
                'DNS & DHCP services',
                'Network troubleshooting',
                'Security protocols'
            ],
            image: '🌐',
            color: 'from-purple-500 to-pink-500'
        },
        {
            id: 6,
            title: 'Hardware Repair & Support',
            category: 'itsupport',
            description: 'Comprehensive hardware troubleshooting, repair, and optimization.',
            technologies: ['PC Assembly', 'Laptop Repair', 'Diagnostics', 'Maintenance'],
            features: [
                'PC assembly & configuration',
                'Laptop repair & upgrades',
                'Printer & peripheral support',
                'Performance optimization',
                'Component replacement'
            ],
            image: '🔧',
            color: 'from-yellow-500 to-orange-500'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'itsupport', label: 'IT Support' }
    ];

    const filtered = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <div className="min-h-screen pt-20 pb-12">
            {/* Hero */}
            <section className="bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 py-16 border-b border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold text-white mb-4">Portfolio</h1>
                    <p className="text-xl text-gray-300">Showcasing my best work across web development and IT infrastructure</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-3 mb-12 justify-center">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                                    activeCategory === cat.id
                                        ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg'
                                        : 'bg-slate-800 text-gray-300 border border-cyan-500/30 hover:border-cyan-400/60'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filtered.map(project => (
                            <div
                                key={project.id}
                                className="group bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl overflow-hidden hover:border-cyan-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
                            >
                                {/* Project Image Area */}
                                <div className={`bg-gradient-to-br ${project.color} h-40 flex items-center justify-center text-6xl relative overflow-hidden`}>
                                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                    <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">
                                        {project.image}
                                    </span>
                                </div>

                                {/* Project Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-4">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="mb-4">
                                        <p className="text-xs text-cyan-400 font-semibold mb-2">TECHNOLOGIES</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div className="border-t border-cyan-500/30 pt-4">
                                        <p className="text-xs text-gray-400 font-semibold mb-3">KEY FEATURES</p>
                                        <ul className="space-y-2">
                                            {project.features.slice(0, 3).map((feature, idx) => (
                                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                                    <span className="text-cyan-400 mr-2 mt-0.5">✓</span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* View More Button */}
                                    <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg hover:from-cyan-500/40 hover:to-teal-500/40 hover:border-cyan-400/60 transition-all duration-300 font-semibold text-sm">
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Stats Section */}
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-xl p-8">
                        <div className="text-center">
                            <p className="text-4xl font-bold text-cyan-400 mb-2">{filtered.length}</p>
                            <p className="text-gray-400">Projects Completed</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-bold text-cyan-400 mb-2">10+</p>
                            <p className="text-gray-400">Technologies</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-bold text-cyan-400 mb-2">5+</p>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-bold text-cyan-400 mb-2">99%</p>
                            <p className="text-gray-400">Uptime Rate</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
