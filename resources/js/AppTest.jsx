import React from 'react';
import { createRoot } from 'react-dom/client';
import './bootstrap';

// Simple test component to see if basic React works
function TestApp() {
    const [page, setPage] = React.useState('home');

    return (
        <div style={{ minHeight: '100vh', padding: '20px', backgroundColor: '#f0f0f0', fontFamily: 'Arial' }}>
            <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#333', color: 'white' }}>
                <button onClick={() => setPage('home')} style={{ marginRight: '10px', padding: '10px 20px' }}>
                    Home
                </button>
                <button onClick={() => setPage('about')} style={{ marginRight: '10px', padding: '10px 20px' }}>
                    About
                </button>
                <button onClick={() => setPage('portfolio')} style={{ marginRight: '10px', padding: '10px 20px' }}>
                    Portfolio
                </button>
                <button onClick={() => setPage('contact')} style={{ padding: '10px 20px' }}>
                    Contact
                </button>
            </nav>

            <main style={{ padding: '20px' }}>
                {page === 'home' && (
                    <div>
                        <h1>Welcome to My Portfolio</h1>
                        <p>Hi, I'm Mike Christopher Mansilao</p>
                        <p>Desktop Support Engineer | IT Support Specialist | Frontend Developer</p>
                    </div>
                )}
                {page === 'about' && (
                    <div>
                        <h1>About Me</h1>
                        <p>I'm a versatile IT professional with expertise in maintaining high-availability systems and building responsive web applications.</p>
                    </div>
                )}
                {page === 'portfolio' && (
                    <div>
                        <h1>My Portfolio</h1>
                        <p>Full-Stack Product Requisition System</p>
                        <p>Modern E-Commerce Frontend</p>
                        <p>IT Support Ticketing Dashboard</p>
                    </div>
                )}
                {page === 'contact' && (
                    <div>
                        <h1>Contact Me</h1>
                        <p>Email: your@email.com</p>
                        <p>Phone: +1 (234) 567-890</p>
                    </div>
                )}
            </main>
        </div>
    );
}

// Find the Blade mount node.
const container = document.getElementById('app');

// Only mount React when the target element exists.
if (container) {
    const root = createRoot(container);

    root.render(
        <React.StrictMode>
            <TestApp />
        </React.StrictMode>
    );
}
