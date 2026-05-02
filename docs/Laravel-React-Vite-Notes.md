# Laravel + React (Vite) Setup Notes

## Objective
Build a Laravel project that renders a React component through a Blade view using Vite.

## Prerequisites
- PHP and Composer installed
- Node.js and npm installed
- A terminal in the project folder

## 1. Create a new Laravel project
```powershell
composer create-project laravel/laravel laravel-react-vite
cd laravel-react-vite
```

## 2. Install frontend dependencies
```powershell
npm install
npm install react react-dom
npm install -D @vitejs/plugin-react@5
```

Why plugin version 5?
- This project uses Vite 7.
- @vitejs/plugin-react v6 expects Vite 8.
- Using v5 avoids peer dependency conflicts.

## 3. Configure Vite for Laravel + React
File: vite.config.js

```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            // React entry file + Laravel CSS entry
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true, // auto refresh on Blade/JS/CSS changes
        }),
        react(), // enables JSX transform + Fast Refresh
    ],
});
```

## 4. Create Blade view with React mount root
File: resources/views/react.blade.php

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel + React</title>

    {{-- Load Vite assets: CSS + React entry --}}
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body>
    {{-- React mounts into this div --}}
    <div id="app"></div>
</body>
</html>
```

## 5. Create React component
File: resources/js/ReactApp.jsx

```jsx
import React from 'react';

export default function ReactApp() {
    return (
        <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
            {/* Visible confirmation that React is mounted correctly */}
            <h1>Hello from React</h1>
        </div>
    );
}
```

## 6. Mount component in React entry file
File: resources/js/app.jsx

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import './bootstrap';
import ReactApp from './ReactApp.jsx';

// Find the Blade mount node.
const container = document.getElementById('app');

// Only mount React when the target element exists.
if (container) {
    const root = createRoot(container);

    root.render(
        <React.StrictMode>
            <ReactApp />
        </React.StrictMode>
    );
}
```

## 7. Route root URL to the Blade view
File: routes/web.php

```php
<?php

use Illuminate\Support\Facades\Route;

// Render the React-enabled Blade page.
Route::get('/', function () {
    return view('react');
});
```

## 8. Run the application
Use two terminals:

Terminal 1:
```powershell
php artisan serve
```

Terminal 2:
```powershell
npm run dev
```

Open in browser:
- http://127.0.0.1:8000

Expected output:
- Hello from React

## 9. Build for production (optional)
```powershell
npm run build
```

## Windows note (important)
On Windows, file names are case-insensitive.
- App.jsx and app.jsx can conflict.
- Use distinct names, for example:
  - app.jsx as entry file
  - ReactApp.jsx as component file

## Quick Troubleshooting
- If React code does not load, check @vite line in Blade includes resources/js/app.jsx.
- If npm install fails with ERESOLVE, verify @vitejs/plugin-react@5 is installed for Vite 7.
- If blank page appears, inspect browser console and verify div id="app" exists.
