import React, { useState } from 'react';

export default function Contact({ setCurrentPage }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        type: 'general'
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would send this data to a backend
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '', type: 'general' });
            setSubmitted(false);
        }, 5000);
    };

    return (
        <div className="min-h-screen pt-20 pb-12">
            {/* Hero */}
            <section className="bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 py-16 border-b border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold text-white mb-4">Get In Touch</h1>
                    <p className="text-xl text-gray-300">Let's discuss your next project or opportunity</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {/* Contact Info Cards */}
                        <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                            <p className="text-gray-400 mb-4">Send me a message anytime</p>
                            <a href="mailto:your@email.com" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                                your@email.com
                            </a>
                        </div>

                        <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
                            <p className="text-gray-400 mb-4">Call me directly</p>
                            <a href="tel:+1234567890" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                                +1 (234) 567-890
                            </a>
                        </div>

                        <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400/60 transition-all duration-300">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Location</h3>
                            <p className="text-gray-400 mb-4">Based in</p>
                            <p className="text-cyan-400 hover:text-cyan-300 font-semibold">
                                Your City, Country
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-gradient-to-br from-slate-800/50 to-teal-900/50 border border-cyan-500/30 rounded-xl p-8">
                            <h2 className="text-2xl font-bold text-white mb-6">Send me a Message</h2>

                            {submitted ? (
                                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg p-6 text-center">
                                    <svg className="w-16 h-16 text-green-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <h3 className="text-xl font-bold text-green-400 mb-2">Message Sent!</h3>
                                    <p className="text-green-300">Thank you for reaching out. I'll get back to you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 transition-colors"
                                                placeholder="Your name"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 transition-colors"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 transition-colors"
                                            placeholder="What is this about?"
                                        />
                                    </div>

                                    {/* Type */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                                            Inquiry Type
                                        </label>
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                                        >
                                            <option value="general">General Inquiry</option>
                                            <option value="freelance">Freelance Project</option>
                                            <option value="fulltime">Full-Time Opportunity</option>
                                            <option value="support">Support Request</option>
                                        </select>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="6"
                                            className="w-full px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 transition-colors resize-none"
                                            placeholder="Tell me about your project..."
                                        ></textarea>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Availability */}
                    <div className="mt-12 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-xl p-8 text-center">
                        <h3 className="text-2xl font-bold text-white mb-4">Availability</h3>
                        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                            I'm currently open to Full-time, Freelance, and Contract opportunities. Whether you have a specific project in mind or want to discuss potential collaboration, I'd love to hear from you!
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <span className="px-4 py-2 bg-green-500/20 border border-green-500/50 text-green-400 rounded-full font-semibold">
                                ✓ Full-Time
                            </span>
                            <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-full font-semibold">
                                ✓ Freelance
                            </span>
                            <span className="px-4 py-2 bg-teal-500/20 border border-teal-500/50 text-teal-400 rounded-full font-semibold">
                                ✓ Contract
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
