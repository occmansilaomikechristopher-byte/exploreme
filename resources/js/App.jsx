import React from 'react';
import { createRoot } from 'react-dom/client';
import './bootstrap';
import PortfolioApp from './portfolio/PortfolioApp';

// Find the Blade mount node.
const container = document.getElementById('app');

// Only mount React when the target element exists.
if (container) {
    const root = createRoot(container);

    root.render(
        <React.StrictMode>
            <PortfolioApp />
        </React.StrictMode>
    );
}
