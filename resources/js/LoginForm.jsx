import React, { useState } from 'react';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }
        
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Here you would typically make an API call to your Laravel backend
            console.log('Login attempt:', { email, password });
            alert('Login form submitted! (This is where you would connect to your Laravel backend)');
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '6px',
        border: '1px solid #e3e3e0',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        backgroundColor: '#fff',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '6px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#1b1b18',
    };

    const errorStyle = {
        color: '#f53003',
        fontSize: '12px',
        marginTop: '4px',
    };

    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FDFDFC',
        padding: '24px',
    };

    const formContainerStyle = {
        width: '100%',
        maxWidth: '400px',
        backgroundColor: '#fff',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    };

    const titleStyle = {
        fontSize: '24px',
        fontWeight: '600',
        color: '#1b1b18',
        marginBottom: '8px',
        textAlign: 'center',
    };

    const subtitleStyle = {
        fontSize: '14px',
        color: '#706f6c',
        marginBottom: '24px',
        textAlign: 'center',
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px 24px',
        backgroundColor: '#1b1b18',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        marginTop: '8px',
    };

    return (
        <div style={containerStyle}>
            <div style={formContainerStyle}>
                <h1 style={titleStyle}>Welcome Back</h1>
                <p style={subtitleStyle}>Sign in to your account</p>
                
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={labelStyle} htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            style={inputStyle}
                        />
                        {errors.email && (
                            <p style={errorStyle}>{errors.email}</p>
                        )}
                    </div>
                    
                    <div style={{ marginBottom: '24px' }}>
                        <label style={labelStyle} htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            style={inputStyle}
                        />
                        {errors.password && (
                            <p style={errorStyle}>{errors.password}</p>
                        )}
                    </div>
                    
                    <button
                        type="submit"
                        style={buttonStyle}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#000'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#1b1b18'}
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
