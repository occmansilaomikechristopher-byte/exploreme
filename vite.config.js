import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            // App.jsx is the production React entry file
            input: ['resources/css/app.css', 'resources/js/App.jsx'],
            refresh: true, // auto-refresh Blade and frontend changes
        }),
        react(), // enables JSX + React Fast Refresh
    ],
});
